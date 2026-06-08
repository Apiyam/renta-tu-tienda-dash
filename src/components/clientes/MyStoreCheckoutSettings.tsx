import { useEffect, useState } from 'react';
import {
    Box,
    Button,
    Card,
    Checkbox,
    Divider,
    FormControl,
    FormLabel,
    IconButton,
    Input,
    Snackbar,
    Stack,
    Textarea,
    Typography,
} from '@mui/joy';
import {
    AddRounded,
    CheckCircle,
    DeleteRounded,
    LocalShippingOutlined,
    PaymentOutlined,
} from '@mui/icons-material';
import { useBusiness } from 'hooks/useBusiness';
import { insertAndReturn, updateOne, deleteOne } from 'lib/supabase';
import { IPaymentMethod, IShippingMethod, PaymentMethodType } from 'types/interfaces';
import { PAYMENT_METHOD_OPTIONS } from 'utils/checkoutConstants';
import { ensureCheckoutDefaults } from 'utils/seedCheckoutDefaults';
import { convertToFormatMoney } from 'utils/Utils';
import LoadingInformation from './LoadingInformation';

export default function MyStoreCheckoutSettings() {
    const { business } = useBusiness();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [paymentMethods, setPaymentMethods] = useState<IPaymentMethod[]>([]);
    const [shippingMethods, setShippingMethods] = useState<IShippingMethod[]>([]);
    const [newShippingName, setNewShippingName] = useState('');
    const [newShippingPrice, setNewShippingPrice] = useState('');
    const [snackbar, setSnackbar] = useState({ open: false, message: '' });

    useEffect(() => {
        const load = async () => {
            if (!business?.id) return;
            setLoading(true);
            const data = await ensureCheckoutDefaults(business.id);
            setPaymentMethods(data.paymentMethods.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)));
            setShippingMethods(data.shippingMethods.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)));
            setLoading(false);
        };
        load();
    }, [business?.id]);

    const showSaved = (message: string) => setSnackbar({ open: true, message });

    const updatePayment = async (method: IPaymentMethod, patch: Partial<IPaymentMethod>) => {
        if (!business?.id) return;
        setSaving(true);
        const updated = { ...method, ...patch };

        if (patch.is_default) {
            for (const pm of paymentMethods) {
                if (pm.id !== method.id && pm.is_default) {
                    await updateOne('business_payment_method', pm.id, { is_default: false });
                }
            }
        }

        const saved = await updateOne('business_payment_method', method.id, {
            is_enabled: updated.is_enabled,
            is_default: updated.is_default,
            config: updated.config,
        });

        if (saved) {
            setPaymentMethods((prev) =>
                prev.map((pm) => {
                    if (pm.id === method.id) return saved;
                    if (patch.is_default) return { ...pm, is_default: false };
                    return pm;
                }),
            );
            showSaved('Métodos de pago actualizados');
        }
        setSaving(false);
    };

    const addShippingMethod = async () => {
        if (!business?.id || !newShippingName.trim()) return;
        setSaving(true);
        const created = await insertAndReturn('business_shipping_method', {
            business_id: business.id,
            name: newShippingName.trim(),
            price: parseFloat(newShippingPrice) || 0,
            is_default: shippingMethods.length === 0,
            is_active: true,
            sort_order: shippingMethods.length,
        });
        if (created) {
            setShippingMethods((prev) => [...prev, created]);
            setNewShippingName('');
            setNewShippingPrice('');
            showSaved('Método de envío agregado');
        }
        setSaving(false);
    };

    const setDefaultShipping = async (method: IShippingMethod) => {
        setSaving(true);
        for (const sm of shippingMethods) {
            await updateOne('business_shipping_method', sm.id, {
                is_default: sm.id === method.id,
            });
        }
        setShippingMethods((prev) =>
            prev.map((sm) => ({ ...sm, is_default: sm.id === method.id })),
        );
        showSaved('Método de envío predeterminado actualizado');
        setSaving(false);
    };

    const removeShipping = async (method: IShippingMethod) => {
        if (method.is_default) {
            showSaved('No puedes eliminar el método predeterminado. Elige otro primero.');
            return;
        }
        setSaving(true);
        await deleteOne('business_shipping_method', method.id);
        setShippingMethods((prev) => prev.filter((sm) => sm.id !== method.id));
        showSaved('Método de envío eliminado');
        setSaving(false);
    };

    const paymentMeta = (type: PaymentMethodType) =>
        PAYMENT_METHOD_OPTIONS.find((o) => o.type === type);

    if (loading) {
        return (
            <LoadingInformation
                title="Cargando..."
                description="Preparando métodos de pago y envío..."
            />
        );
    }

    return (
        <Stack spacing={2}>
            <Card>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <PaymentOutlined color="primary" />
                    <Typography level="title-md">Métodos de pago</Typography>
                </Stack>
                <Typography level="body-sm" sx={{ mb: 2 }}>
                    Activa hasta 4 métodos de pago. Por defecto se usa cotización por WhatsApp.
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Stack spacing={2}>
                    {paymentMethods.map((method) => {
                        const meta = paymentMeta(method.method_type);
                        return (
                            <Box
                                key={method.id}
                                sx={{
                                    p: 2,
                                    borderRadius: 'md',
                                    border: '1px solid',
                                    borderColor: method.is_enabled ? 'primary.outlinedBorder' : 'neutral.outlinedBorder',
                                    bgcolor: method.is_enabled ? 'primary.softBg' : 'background.level1',
                                }}
                            >
                                <Stack spacing={1.5}>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                        <Box>
                                            <Typography level="title-sm">{meta?.label ?? method.label}</Typography>
                                            <Typography level="body-xs">{meta?.description}</Typography>
                                        </Box>
                                        <Checkbox
                                            checked={method.is_enabled}
                                            onChange={(e) =>
                                                updatePayment(method, { is_enabled: e.target.checked })
                                            }
                                            label="Activo"
                                        />
                                    </Stack>
                                    {method.is_enabled && (
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Checkbox
                                                checked={method.is_default}
                                                onChange={(e) =>
                                                    e.target.checked &&
                                                    updatePayment(method, { is_default: true })
                                                }
                                                label="Predeterminado"
                                            />
                                            {method.method_type === 'mercadopago_link' && (
                                                <FormControl sx={{ flex: 1 }}>
                                                    <FormLabel>Link de Mercado Pago</FormLabel>
                                                    <Input
                                                        placeholder="https://mpago.la/..."
                                                        value={method.config?.mercadopago_url ?? ''}
                                                        onChange={(e) => {
                                                            const config = {
                                                                ...method.config,
                                                                mercadopago_url: e.target.value,
                                                            };
                                                            setPaymentMethods((prev) =>
                                                                prev.map((pm) =>
                                                                    pm.id === method.id ? { ...pm, config } : pm,
                                                                ),
                                                            );
                                                        }}
                                                        onBlur={() =>
                                                            updatePayment(method, {
                                                                config: {
                                                                    ...method.config,
                                                                    mercadopago_url:
                                                                        method.config?.mercadopago_url ?? '',
                                                                },
                                                            })
                                                        }
                                                    />
                                                </FormControl>
                                            )}
                                            {method.method_type === 'bank_transfer' && (
                                                <FormControl sx={{ flex: 1 }}>
                                                    <FormLabel>Datos bancarios</FormLabel>
                                                    <Textarea
                                                        minRows={2}
                                                        placeholder="Banco, CLABE, titular..."
                                                        value={method.config?.bank_details ?? ''}
                                                        onChange={(e) => {
                                                            const config = {
                                                                ...method.config,
                                                                bank_details: e.target.value,
                                                            };
                                                            setPaymentMethods((prev) =>
                                                                prev.map((pm) =>
                                                                    pm.id === method.id ? { ...pm, config } : pm,
                                                                ),
                                                            );
                                                        }}
                                                        onBlur={() =>
                                                            updatePayment(method, {
                                                                config: {
                                                                    ...method.config,
                                                                    bank_details:
                                                                        method.config?.bank_details ?? '',
                                                                },
                                                            })
                                                        }
                                                    />
                                                </FormControl>
                                            )}
                                        </Stack>
                                    )}
                                </Stack>
                            </Box>
                        );
                    })}
                </Stack>
            </Card>

            <Card>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <LocalShippingOutlined color="primary" />
                    <Typography level="title-md">Métodos de envío</Typography>
                </Stack>
                <Typography level="body-sm" sx={{ mb: 2 }}>
                    Define tus opciones de envío. Puedes agregar un costo que se sumará al total del pedido.
                    El predeterminado es &quot;Envío nacional&quot; (costo $0, se confirma con el cliente).
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Stack spacing={1.5}>
                    {shippingMethods.map((method) => (
                        <Stack
                            key={method.id}
                            direction="row"
                            alignItems="center"
                            spacing={1}
                            sx={{
                                p: 1.5,
                                borderRadius: 'md',
                                border: '1px solid',
                                borderColor: method.is_default ? 'success.outlinedBorder' : 'neutral.outlinedBorder',
                            }}
                        >
                            <Typography level="body-md" sx={{ flex: 1 }}>
                                {method.name}
                                {Number(method.price ?? 0) > 0
                                    ? ` — ${convertToFormatMoney(Number(method.price))}`
                                    : ''}
                                {method.is_default ? ' (predeterminado)' : ''}
                            </Typography>
                            {!method.is_default && (
                                <Button
                                    size="sm"
                                    variant="soft"
                                    onClick={() => setDefaultShipping(method)}
                                    disabled={saving}
                                >
                                    Hacer predeterminado
                                </Button>
                            )}
                            {!method.is_default && (
                                <IconButton
                                    size="sm"
                                    color="danger"
                                    variant="soft"
                                    onClick={() => removeShipping(method)}
                                >
                                    <DeleteRounded />
                                </IconButton>
                            )}
                        </Stack>
                    ))}
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mt: 2 }}>
                    <Input
                        placeholder='Ej: Envío por Estafeta'
                        value={newShippingName}
                        onChange={(e) => setNewShippingName(e.target.value)}
                        sx={{ flex: 1 }}
                    />
                    <Input
                        type="number"
                        placeholder="Costo ($0 = por cotizar)"
                        value={newShippingPrice}
                        onChange={(e) => setNewShippingPrice(e.target.value)}
                        startDecorator="$"
                        sx={{ width: { xs: '100%', sm: 180 } }}
                        slotProps={{ input: { min: 0, step: '0.01' } }}
                    />
                    <Button
                        startDecorator={<AddRounded />}
                        onClick={addShippingMethod}
                        loading={saving}
                        disabled={!newShippingName.trim()}
                    >
                        Agregar envío
                    </Button>
                </Stack>
            </Card>

            <Snackbar
                open={snackbar.open}
                onClose={() => setSnackbar({ open: false, message: '' })}
                autoHideDuration={2500}
                color="success"
                variant="solid"
                startDecorator={<CheckCircle />}
            >
                {snackbar.message}
            </Snackbar>
        </Stack>
    );
}
