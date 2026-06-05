import { useEffect, useState } from 'react';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Card from '@mui/joy/Card';
import CardActions from '@mui/joy/CardActions';
import CardOverflow from '@mui/joy/CardOverflow';
import Divider from '@mui/joy/Divider';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import { CheckCircle, Palette } from '@mui/icons-material';
import { Snackbar } from '@mui/joy';
import { useBusiness } from 'hooks/useBusiness';
import { DEFAULT_CONFIG } from 'components/commons/constants';
import { IConfig } from 'types/types';
import LoadingInformation from './LoadingInformation';
import HeaderStyleEditor from './HeaderStyleEditor';
import { mergeConfigWithHeader, normalizeHeaderConfig } from 'utils/headerConfig';

const BRAND_COLOR_FIELDS: { key: keyof IConfig; label: string; hint?: string }[] = [
    { key: 'pageBackgroundColor', label: 'Fondo del catálogo', hint: 'Color sólido de fondo en la tiendita (por defecto blanco)' },
    { key: 'primaryColor', label: 'Color principal', hint: 'Navegación, chips activos y acentos generales' },
    { key: 'priceColor', label: 'Color de precios', hint: 'Precios en tarjetas de producto y detalle' },
    { key: 'cartButtonColor', label: 'Botón agregar al carrito', hint: 'Fondo del botón en el catálogo' },
    { key: 'strongColor', label: 'Color fuerte', hint: 'Énfasis y detalles' },
    { key: 'level2', label: 'Nivel 2', hint: 'Fondos suaves en la tienda' },
];

export default function MyColorPreferences() {
    const { business, updateBusiness } = useBusiness();
    const [config, setConfig] = useState<IConfig>(DEFAULT_CONFIG);
    const [isSaving, setIsSaving] = useState(false);
    const [openSnackbar, setOpenSnackbar] = useState(false);

    useEffect(() => {
        if (business?.config) {
            const merged = { ...DEFAULT_CONFIG, ...business.config };
            merged.priceColor = merged.priceColor ?? merged.primaryColor;
            merged.cartButtonColor = merged.cartButtonColor ?? merged.primaryColor;
            merged.pageBackgroundColor = merged.pageBackgroundColor ?? '#ffffff';
            merged.header = normalizeHeaderConfig(merged);
            setConfig(merged);
        }
    }, [business]);

    if (!business) {
        return <LoadingInformation />;
    }

    const handleColorChange = (key: keyof IConfig, value: string) => {
        setConfig((prev) => ({ ...prev, [key]: value }));
    };

    const save = async () => {
        setIsSaving(true);
        const header = normalizeHeaderConfig(config);
        const payload = mergeConfigWithHeader({ ...config, header }, header);
        await updateBusiness({ ...business, config: payload });
        setConfig(payload);
        setIsSaving(false);
        setOpenSnackbar(true);
    };

    return (
        <Stack spacing={2}>
            <Card sx={{ overflow: 'visible' }}>
                <Box sx={{ mb: 1 }}>
                    <Typography level="title-md">Apariencia de tu tiendita</Typography>
                    <Typography level="body-sm">
                        Configura el encabezado (fondo, altura, búsqueda, filtros, logo) y los colores
                        de botones y precios en el catálogo.
                    </Typography>
                </Box>
                <Divider />

                <HeaderStyleEditor business={business} config={config} onChange={setConfig} />

                <Divider sx={{ my: 2 }} />

                <Typography level="title-sm" sx={{ mb: 1 }}>
                    Colores del catálogo
                </Typography>
                <Stack spacing={2} sx={{ my: 1 }}>
                    {BRAND_COLOR_FIELDS.map(({ key, label, hint }) => (
                        <FormControl key={key} orientation="horizontal" sx={{ gap: 2, alignItems: 'center' }}>
                            <Input
                                type="color"
                                value={String(config[key] ?? '')}
                                onChange={(e) => handleColorChange(key, e.target.value)}
                                sx={{ width: 56, minWidth: 56, p: 0.5 }}
                            />
                            <Box sx={{ flex: 1 }}>
                                <FormLabel>{label}</FormLabel>
                                {hint ? (
                                    <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                                        {hint}
                                    </Typography>
                                ) : null}
                            </Box>
                            <Input
                                size="sm"
                                value={String(config[key] ?? '')}
                                onChange={(e) => handleColorChange(key, e.target.value)}
                                sx={{ maxWidth: 120 }}
                            />
                        </FormControl>
                    ))}
                </Stack>

                <CardOverflow sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
                    <CardActions sx={{ alignSelf: 'flex-end', pt: 2 }}>
                        <Button
                            size="sm"
                            variant="solid"
                            startDecorator={<Palette />}
                            onClick={save}
                            loading={isSaving}
                        >
                            Guardar apariencia
                        </Button>
                    </CardActions>
                </CardOverflow>
            </Card>

            <Snackbar
                open={openSnackbar}
                onClose={() => setOpenSnackbar(false)}
                autoHideDuration={2000}
                color="success"
                size="sm"
                variant="solid"
                startDecorator={<CheckCircle />}
            >
                Apariencia guardada correctamente
            </Snackbar>
        </Stack>
    );
}
