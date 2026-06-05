import { useEffect, useMemo, useState } from 'react';
import {
    Button,
    Card,
    Chip,
    Divider,
    IconButton,
    Input,
    Option,
    Select,
    Sheet,
    Stack,
    Table,
    Tooltip,
    Typography,
} from '@mui/joy';
import DeleteRounded from '@mui/icons-material/DeleteRounded';
import SearchRounded from '@mui/icons-material/SearchRounded';
import Visibility from '@mui/icons-material/Visibility';
import { useBusiness } from 'hooks/useBusiness';
import { deleteOne, query, updateOne } from 'pages/api/supabase';
import { ISale } from 'types/interfaces';
import { convertToFormatMoney } from 'utils/Utils';
import {
    SALE_STATUSES,
    SALE_STATUS_LABELS,
    normalizeSaleStatus,
    saleStatusColor,
    saleStatusLabel,
    type SaleStatus,
} from 'utils/saleStatus';
import { clampPage, paginateSlice } from 'utils/tablePagination';
import LoadingInformation from './LoadingInformation';
import SaleOrderDetailModal from './SaleOrderDetailModal';
import ConfirmationDialog from './ConfirmationDialog';
import TablePagination, { DEFAULT_PAGE_SIZE } from './TablePagination';

function formatDate(value?: string) {
    if (!value) return '-';
    return new Intl.DateTimeFormat('es-MX', {
        dateStyle: 'short',
        timeStyle: 'short',
    }).format(new Date(value));
}

const ALL_STATUS_FILTER = 'all';

export default function MySales() {
    const { business } = useBusiness();
    const [loading, setLoading] = useState(true);
    const [sales, setSales] = useState<ISale[]>([]);
    const [updatingId, setUpdatingId] = useState<number | null>(null);
    const [detailSale, setDetailSale] = useState<ISale | null>(null);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>(ALL_STATUS_FILTER);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
    const [saleToDelete, setSaleToDelete] = useState<ISale | null>(null);
    const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const loadSales = async () => {
        if (!business?.id) return;
        setLoading(true);
        const rows = (await query('sale', 'business_id', business.id)) || [];
        const sorted = [...rows].sort(
            (a, b) =>
                new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime(),
        );
        setSales(sorted);
        setLoading(false);
    };

    useEffect(() => {
        loadSales();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [business?.id]);

    const filteredSales = useMemo(() => {
        const q = search.trim().toLowerCase();
        return sales.filter((sale) => {
            const status = normalizeSaleStatus(String(sale.status));
            if (statusFilter !== ALL_STATUS_FILTER && status !== statusFilter) {
                return false;
            }
            if (!q) return true;
            return (
                sale.customer_name?.toLowerCase().includes(q) ||
                sale.customer_whatsapp?.replace(/\D/g, '').includes(q.replace(/\D/g, '')) ||
                sale.customer_whatsapp?.toLowerCase().includes(q) ||
                String(sale.id).includes(q) ||
                sale.payment_method_label?.toLowerCase().includes(q)
            );
        });
    }, [sales, search, statusFilter]);

    useEffect(() => {
        setPage((p) => clampPage(p, filteredSales.length, pageSize));
    }, [filteredSales.length, pageSize, search, statusFilter]);

    const paginatedSales = useMemo(
        () => paginateSlice(filteredSales, page, pageSize),
        [filteredSales, page, pageSize],
    );

    const handleStatusChange = async (saleId: number, status: SaleStatus) => {
        setUpdatingId(saleId);
        try {
            await updateOne('sale', saleId, { status });
            setSales((prev) =>
                prev.map((s) => (s.id === saleId ? { ...s, status } : s)),
            );
            if (detailSale?.id === saleId) {
                setDetailSale((prev) => (prev ? { ...prev, status } : prev));
            }
        } catch (e) {
            console.error(e);
        } finally {
            setUpdatingId(null);
        }
    };

    const handleSaleUpdated = (updated: ISale) => {
        setSales((prev) => prev.map((s) => (s.id === updated.id ? { ...s, ...updated } : s)));
        setDetailSale(updated);
    };

    const confirmDeleteSale = (sale: ISale) => {
        setSaleToDelete(sale);
        setOpenConfirmDelete(true);
    };

    const deleteSale = async () => {
        if (!saleToDelete) return;
        setDeletingId(saleToDelete.id);
        try {
            await deleteOne('sale', saleToDelete.id);
            setSales((prev) => prev.filter((s) => s.id !== saleToDelete.id));
            if (detailSale?.id === saleToDelete.id) {
                setDetailSale(null);
            }
            setOpenConfirmDelete(false);
            setSaleToDelete(null);
        } catch (e) {
            console.error(e);
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return (
            <LoadingInformation
                title="Cargando ventas..."
                description="Obteniendo el historial de pedidos..."
            />
        );
    }

    return (
        <Stack spacing={2}>
            <Card>
                <Typography level="title-md">Ventas y pedidos</Typography>
                <Typography level="body-sm" sx={{ mb: 1 }}>
                    Pedidos desde tu tiendita. Busca, filtra por estado y administra cada pedido.
                </Typography>
                <Divider sx={{ my: 1 }} />

                <Stack
                    direction={{ xs: 'column', md: 'row' }}
                    spacing={1.5}
                    sx={{ mb: 2 }}
                >
                    <Input
                        size="sm"
                        placeholder="Buscar por cliente, WhatsApp o # pedido..."
                        startDecorator={<SearchRounded />}
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        sx={{ flex: 1 }}
                    />
                    <Select
                        size="sm"
                        value={statusFilter}
                        onChange={(_, v) => {
                            if (v != null) {
                                setStatusFilter(v as string);
                                setPage(1);
                            }
                        }}
                        sx={{ minWidth: { xs: '100%', md: 200 } }}
                    >
                        <Option value={ALL_STATUS_FILTER}>Todos los estados</Option>
                        {SALE_STATUSES.map((s) => (
                            <Option key={s} value={s}>
                                {SALE_STATUS_LABELS[s]}
                            </Option>
                        ))}
                    </Select>
                </Stack>

                <Sheet sx={{ overflow: 'auto', maxHeight: '65vh' }}>
                    {sales.length === 0 ? (
                        <Typography level="body-md">
                            Aún no hay ventas. Cuando un cliente confirme un pedido, aparecerá aquí.
                        </Typography>
                    ) : filteredSales.length === 0 ? (
                        <Typography level="body-md">
                            No hay pedidos que coincidan con tu búsqueda o filtro.
                        </Typography>
                    ) : (
                        <Table stickyHeader variant="outlined" stripe="even" sx={{ minWidth: 1080 }}>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Fecha</th>
                                    <th>Cliente</th>
                                    <th>Total</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedSales.map((sale) => {
                                    const status = normalizeSaleStatus(String(sale.status));
                                    return (
                                        <tr key={sale.id}>
                                            <td>
                                                <Typography level="body-sm" fontWeight="md">
                                                    {sale.id}
                                                </Typography>
                                            </td>
                                            <td>{formatDate(sale.created_at)}</td>
                                            <td>
                                                <Typography level="body-sm" fontWeight="md">
                                                    {sale.customer_name}
                                                </Typography>
                                                <Typography
                                                    level="body-xs"
                                                    sx={{ color: 'text.tertiary' }}
                                                >
                                                    {sale.customer_whatsapp}
                                                </Typography>
                                            </td>
                                            <td>{convertToFormatMoney(Number(sale.total))}</td>
                                            <td>
                                                <Stack spacing={1} alignItems="flex-start">
                                                    
                                                    <Select
                                                        size="sm"
                                                        value={status}
                                                        disabled={updatingId === sale.id}
                                                        color={saleStatusColor(status)}
                                                        onChange={(_, value) => {
                                                            if (value) {
                                                                handleStatusChange(
                                                                    sale.id,
                                                                    value as SaleStatus,
                                                                );
                                                            }
                                                        }}
                                                        sx={{ minWidth: 140 }}
                                                    >
                                                        {SALE_STATUSES.map((s) => (
                                                            <Option key={s} value={s}>
                                                                {SALE_STATUS_LABELS[s]}
                                                            </Option>
                                                        ))}
                                                    </Select>
                                                </Stack>
                                            </td>
                                            <td>
                                                <Stack direction="row" alignItems="center">
                                                    <Tooltip title="Ver pedido">
                                                        <IconButton
                                                            size="sm"
                                                            variant="soft"
                                                            color="primary"
                                                            onClick={() => setDetailSale(sale)}
                                                        >
                                                            <Visibility />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Eliminar pedido">
                                                        <IconButton
                                                            size="sm"
                                                            variant="soft"
                                                            color="danger"
                                                            disabled={deletingId === sale.id}
                                                            onClick={() => confirmDeleteSale(sale)}
                                                        >
                                                            <DeleteRounded />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Stack>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </Table>
                    )}
                </Sheet>

                {filteredSales.length > 0 ? (
                    <TablePagination
                        page={page}
                        pageSize={pageSize}
                        totalItems={filteredSales.length}
                        onPageChange={setPage}
                        onPageSizeChange={(size) => {
                            setPageSize(size);
                            setPage(1);
                        }}
                        itemLabel="pedidos"
                    />
                ) : null}
            </Card>

            <SaleOrderDetailModal
                sale={detailSale}
                businessName={business?.name || 'Tu negocio'}
                open={Boolean(detailSale)}
                onClose={() => setDetailSale(null)}
                onSaleUpdated={handleSaleUpdated}
            />

            <ConfirmationDialog
                open={openConfirmDelete}
                title="¿Eliminar este pedido?"
                description={
                    saleToDelete
                        ? `Se eliminará el pedido #${saleToDelete.id} de ${saleToDelete.customer_name} y sus productos asociados. Esta acción no se puede deshacer.`
                        : 'Esta acción no se puede deshacer.'
                }
                onCancel={() => {
                    setOpenConfirmDelete(false);
                    setSaleToDelete(null);
                }}
                onConfirm={deleteSale}
            />
        </Stack>
    );
}
