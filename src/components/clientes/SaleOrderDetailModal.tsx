import { useCallback, useEffect, useState } from 'react';
import {
    Box,
    Button,
    Chip,
    Divider,
    FormControl,
    FormLabel,
    IconButton,
    Link,
    Modal,
    ModalDialog,
    Option,
    Select,
    Sheet,
    Stack,
    Table,
    Textarea,
    Typography,
} from '@mui/joy';
import WhatsApp from '@mui/icons-material/WhatsApp';
import Close from '@mui/icons-material/Close';
import { insertAndReturn, query, updateOne } from 'lib/supabase';
import type { ISale, ISaleComment, ISaleItem } from 'types/interfaces';
import { convertToFormatMoney } from 'utils/Utils';
import {
    SALE_STATUSES,
    SALE_STATUS_LABELS,
    normalizeSaleStatus,
    saleStatusColor,
    saleStatusLabel,
    type SaleStatus,
} from 'utils/saleStatus';
import {
    buildSaleCustomerMessage,
    openWhatsAppToCustomer,
    whatsAppUrl,
} from 'utils/saleWhatsApp';

const PAYMENT_TYPE_LABELS: Record<string, string> = {
    mercadopago_link: 'Link de Mercado Pago',
    bank_transfer: 'Transferencia bancaria',
    cash_on_delivery: 'Pago contra entrega',
    whatsapp_quote: 'Cotización por WhatsApp',
};

function formatDate(value?: string) {
    if (!value) return '-';
    return new Intl.DateTimeFormat('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(value));
}

interface SaleOrderDetailModalProps {
    sale: ISale | null;
    businessName: string;
    open: boolean;
    onClose: () => void;
    onSaleUpdated: (sale: ISale) => void;
}

export default function SaleOrderDetailModal({
    sale,
    businessName,
    open,
    onClose,
    onSaleUpdated,
}: SaleOrderDetailModalProps) {
    const [items, setItems] = useState<ISaleItem[]>([]);
    const [comments, setComments] = useState<ISaleComment[]>([]);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<SaleStatus>('pending');
    const [savingStatus, setSavingStatus] = useState(false);
    const [commentDraft, setCommentDraft] = useState('');
    const [savingComment, setSavingComment] = useState(false);
    const [messageDraft, setMessageDraft] = useState('');

    const loadDetail = useCallback(async () => {
        if (!sale?.id) return;
        setLoading(true);
        try {
            const [itemRows, commentRows] = await Promise.all([
                query('sale_item', 'sale_id', sale.id),
                query('sale_comment', 'sale_id', sale.id),
            ]);
            setItems((itemRows as ISaleItem[]) || []);
            const sortedComments = [...((commentRows as ISaleComment[]) || [])].sort(
                (a, b) =>
                    new Date(b.created_at || 0).getTime() -
                    new Date(a.created_at || 0).getTime(),
            );
            setComments(sortedComments);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, [sale?.id]);

    useEffect(() => {
        if (!open || !sale) return;
        setStatus(normalizeSaleStatus(String(sale.status)));
        setCommentDraft('');
        loadDetail();
    }, [open, sale, loadDetail]);

    useEffect(() => {
        if (!open || !sale || items.length === 0) return;
        setMessageDraft(buildSaleCustomerMessage(sale, items, businessName));
    }, [open, sale, items, businessName]);

    if (!sale) return null;

    const handleStatusSave = async (next: SaleStatus) => {
        setSavingStatus(true);
        try {
            const updated = await updateOne('sale', sale.id, { status: next });
            if (updated) {
                const merged = { ...sale, ...updated, status: next };
                setStatus(next);
                onSaleUpdated(merged);
                setMessageDraft(buildSaleCustomerMessage(merged, items, businessName));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setSavingStatus(false);
        }
    };

    const handleAddComment = async () => {
        const body = commentDraft.trim();
        if (!body) return;
        setSavingComment(true);
        try {
            const row = await insertAndReturn('sale_comment', {
                sale_id: sale.id,
                body,
            });
            if (row) {
                setComments((prev) => [row as ISaleComment, ...prev]);
                setCommentDraft('');
            }
        } catch (e) {
            console.error(e);
        } finally {
            setSavingComment(false);
        }
    };

    const customerPhone = sale.customer_whatsapp;
    const paymentLabel =
        sale.payment_method_label ||
        PAYMENT_TYPE_LABELS[sale.payment_method_type] ||
        sale.payment_method_type;

    return (
        <Modal open={open} onClose={onClose} sx={{ zIndex: 999999 }}>
            <ModalDialog
                layout="center"
                sx={{
                    width: { xs: '96%', sm: 720 },
                    maxWidth: '100%',
                    maxHeight: '92vh',
                    overflow: 'auto',
                }}
            >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                        <Typography level="title-lg">Pedido #{sale.id}</Typography>
                        <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
                            {formatDate(sale.created_at)}
                        </Typography>
                    </Box>
                    <IconButton variant="plain" color="neutral" onClick={onClose} aria-label="Cerrar">
                        <Close />
                    </IconButton>
                </Stack>

                <Chip
                    size="md"
                    color={saleStatusColor(status)}
                    sx={{ alignSelf: 'flex-start', mt: 1 }}
                >
                    {saleStatusLabel(status)}
                </Chip>

                <Divider sx={{ my: 2 }} />

                {loading ? (
                    <Typography level="body-md">Cargando detalle del pedido...</Typography>
                ) : (
                    <Stack spacing={2.5}>
                        <Sheet variant="outlined" sx={{ p: 2, borderRadius: 'md' }}>
                            <Typography level="title-sm" sx={{ mb: 1 }}>
                                Cliente
                            </Typography>
                            <Stack spacing={0.5}>
                                <Typography level="body-md">
                                    <strong>Nombre:</strong> {sale.customer_name}
                                </Typography>
                                <Typography level="body-md">
                                    <strong>WhatsApp:</strong>{' '}
                                    <Link
                                        href={whatsAppUrl(customerPhone)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {sale.customer_whatsapp}
                                    </Link>
                                </Typography>
                            </Stack>
                            <Button
                                sx={{ mt: 1.5 }}
                                color="success"
                                startDecorator={<WhatsApp />}
                                onClick={() =>
                                    openWhatsAppToCustomer(customerPhone, messageDraft)
                                }
                            >
                                Enviar mensaje al cliente
                            </Button>
                        </Sheet>

                        <Box>
                            <Typography level="title-sm" sx={{ mb: 1 }}>
                                Productos
                            </Typography>
                            <Sheet variant="outlined" sx={{ overflow: 'auto', borderRadius: 'md' }}>
                                <Table size="sm" stripe="odd">
                                    <thead>
                                        <tr>
                                            <th>Producto</th>
                                            <th>Cant.</th>
                                            <th>P. unit.</th>
                                            <th>Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items.length === 0 ? (
                                            <tr>
                                                <td colSpan={4}>
                                                    <Typography level="body-sm">
                                                        Sin líneas de producto registradas.
                                                    </Typography>
                                                </td>
                                            </tr>
                                        ) : (
                                            items.map((item) => (
                                                <tr key={item.id ?? `${item.product_title}-${item.quantity}`}>
                                                    <td>{item.product_title}</td>
                                                    <td>{item.quantity}</td>
                                                    <td>
                                                        {convertToFormatMoney(Number(item.unit_price))}
                                                    </td>
                                                    <td>
                                                        {convertToFormatMoney(Number(item.line_total))}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </Table>
                            </Sheet>
                        </Box>

                        <Sheet variant="soft" sx={{ p: 2, borderRadius: 'md' }}>
                            <Typography level="title-sm" sx={{ mb: 1 }}>
                                Envío y pago
                            </Typography>
                            <Stack spacing={0.5}>
                                <Typography level="body-sm">
                                    <strong>Envío:</strong>{' '}
                                    {sale.shipping_method_name || 'Envío nacional'}
                                    {Number(sale.shipping_cost) > 0 &&
                                        ` (+${convertToFormatMoney(Number(sale.shipping_cost))})`}
                                </Typography>
                                {sale.notes?.trim() ? (
                                    <Typography level="body-sm">
                                        <strong>Dirección:</strong> {sale.notes.trim()}
                                    </Typography>
                                ) : null}
                                <Typography level="body-sm">
                                    <strong>Pago:</strong> {paymentLabel}
                                </Typography>
                                <Typography level="body-sm">
                                    <strong>Subtotal productos:</strong>{' '}
                                    {convertToFormatMoney(Number(sale.subtotal))}
                                </Typography>
                                <Typography level="title-md" sx={{ mt: 0.5 }}>
                                    Total: {convertToFormatMoney(Number(sale.total))}
                                </Typography>
                            </Stack>
                        </Sheet>

                        <FormControl>
                            <FormLabel>Estado del pedido</FormLabel>
                            <Select
                                value={status}
                                disabled={savingStatus}
                                color={saleStatusColor(status)}
                                onChange={(_, value) => {
                                    if (value) {
                                        const next = value as SaleStatus;
                                        setStatus(next);
                                        handleStatusSave(next);
                                    }
                                }}
                            >
                                {SALE_STATUSES.map((s) => (
                                    <Option key={s} value={s}>
                                        {SALE_STATUS_LABELS[s]}
                                    </Option>
                                ))}
                            </Select>
                        </FormControl>

                        <Box>
                            <Typography level="title-sm" sx={{ mb: 1 }}>
                                Mensaje para WhatsApp
                            </Typography>
                            <Textarea
                                minRows={6}
                                value={messageDraft}
                                onChange={(e) => setMessageDraft(e.target.value)}
                                placeholder="Edita el mensaje antes de enviarlo al cliente..."
                            />
                            <Button
                                sx={{ mt: 1 }}
                                variant="soft"
                                color="success"
                                startDecorator={<WhatsApp />}
                                onClick={() =>
                                    openWhatsAppToCustomer(customerPhone, messageDraft)
                                }
                            >
                                Abrir WhatsApp con este mensaje
                            </Button>
                        </Box>

                        <Box>
                            <Typography level="title-sm" sx={{ mb: 1 }}>
                                Seguimiento interno
                            </Typography>
                            <Sheet
                                variant="outlined"
                                sx={{
                                    p: 1.5,
                                    borderRadius: 'md',
                                    maxHeight: 200,
                                    overflow: 'auto',
                                    mb: 1.5,
                                }}
                            >
                                {comments.length === 0 ? (
                                    <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
                                        Sin comentarios. Agrega notas sobre el pedido (solo tú las
                                        ves).
                                    </Typography>
                                ) : (
                                    <Stack spacing={1.5}>
                                        {comments.map((c) => (
                                            <Box key={c.id}>
                                                <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                                                    {formatDate(c.created_at)}
                                                </Typography>
                                                <Typography level="body-sm" sx={{ whiteSpace: 'pre-wrap' }}>
                                                    {c.body}
                                                </Typography>
                                            </Box>
                                        ))}
                                    </Stack>
                                )}
                            </Sheet>
                            <FormControl>
                                <FormLabel>Nuevo comentario</FormLabel>
                                <Textarea
                                    minRows={2}
                                    placeholder="Ej. Cliente pidió cambio de dirección, guía enviada..."
                                    value={commentDraft}
                                    onChange={(e) => setCommentDraft(e.target.value)}
                                />
                            </FormControl>
                            <Button
                                sx={{ mt: 1 }}
                                loading={savingComment}
                                disabled={!commentDraft.trim()}
                                onClick={handleAddComment}
                            >
                                Guardar comentario
                            </Button>
                        </Box>

                        {sale.notes?.trim() ? (
                            <Sheet variant="outlined" sx={{ p: 1.5, borderRadius: 'md' }}>
                                <Typography level="body-xs" sx={{ color: 'text.tertiary', mb: 0.5 }}>
                                    Nota del pedido (registro inicial)
                                </Typography>
                                <Typography level="body-sm" sx={{ whiteSpace: 'pre-wrap' }}>
                                    {sale.notes}
                                </Typography>
                            </Sheet>
                        ) : null}
                    </Stack>
                )}

                <Divider sx={{ my: 2 }} />
                <Stack direction="row" justifyContent="flex-end">
                    <Button variant="outlined" color="neutral" onClick={onClose}>
                        Cerrar
                    </Button>
                </Stack>
            </ModalDialog>
        </Modal>
    );
}
