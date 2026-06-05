import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Box, Button, Snackbar, Stack, Typography } from '@mui/joy';
import ArrowBack from '@mui/icons-material/ArrowBack';
import CheckCircle from '@mui/icons-material/CheckCircle';
import { useBusiness } from 'hooks/useBusiness';
import { queryOne } from 'pages/api/supabase';
import { IService } from 'types/interfaces';
import { PRODUCTS_LIST_PATH } from 'utils/productFormRoutes';
import LoadingInformation from './LoadingInformation';
import ProductFormContent, { defaultProduct } from './ProductFormContent';

interface ProductFormPageProps {
    productId?: number;
}

export default function ProductFormPage({ productId }: ProductFormPageProps) {
    const router = useRouter();
    const { business, services, refreshServices } = useBusiness();
    const [product, setProduct] = useState<IService | null>(productId ? null : defaultProduct);
    const [loadingProduct, setLoadingProduct] = useState(Boolean(productId));
    const [isSaving, setIsSaving] = useState(false);
    const [canSave, setCanSave] = useState(false);
    const [snackOpen, setSnackOpen] = useState(false);
    const saveRef = useRef<(() => void) | null>(null);

    const isNew = !productId;

    useEffect(() => {
        if (!productId) {
            setProduct(defaultProduct);
            setLoadingProduct(false);
            return;
        }
        const fromList = services?.find((s) => s.id === productId);
        if (fromList) {
            setProduct(fromList);
            setLoadingProduct(false);
            return;
        }
        (async () => {
            setLoadingProduct(true);
            const row = await queryOne('service', 'id', String(productId));
            setProduct(row ? ({ ...defaultProduct, ...row } as IService) : null);
            setLoadingProduct(false);
        })();
    }, [productId, services]);

    const goBack = () => router.push(PRODUCTS_LIST_PATH);

    const handleSave = async (data: IService, wasNew: boolean) => {
        await refreshServices();
        setSnackOpen(true);
        setTimeout(() => {
            router.push(PRODUCTS_LIST_PATH);
        }, 400);
    };

    if (loadingProduct) {
        return (
            <LoadingInformation
                title="Cargando producto..."
                description="Preparando el formulario..."
            />
        );
    }

    if (productId && !product) {
        return (
            <Stack spacing={2}>
                <Typography level="body-md">No se encontró el producto.</Typography>
            </Stack>
        );
    }

    return (
        <>
            <Stack spacing={2}>

                <ProductFormContent
                    product={isNew ? null : product}
                    active
                    variant="page"
                    onSave={handleSave}
                    saveRef={saveRef}
                    onSavingChange={setIsSaving}
                    onValidChange={setCanSave}
                />
            </Stack>

            <Box
                sx={{
                    position: 'fixed',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 9990,
                    bgcolor: 'background.surface',
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    px: 2,
                    py: 1.5,
                    pb: 'max(12px, env(safe-area-inset-bottom))',
                    display: 'flex',
                    gap: 1,
                    maxWidth: '100%',
                    boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
                }}
            >
                <Button
                    variant="outlined"
                    color="neutral"
                    onClick={goBack}
                    disabled={isSaving}
                    sx={{ flex: 1 }}
                >
                    Cancelar
                </Button>
                <Button
                    onClick={() => saveRef.current?.()}
                    loading={isSaving}
                    disabled={!canSave}
                    sx={{ flex: 1 }}
                >
                    Guardar
                </Button>
            </Box>

            <Snackbar
                open={snackOpen}
                autoHideDuration={2000}
                color="success"
                variant="solid"
                startDecorator={<CheckCircle />}
                onClose={() => setSnackOpen(false)}
            >
                {isNew ? 'Producto creado correctamente' : 'Cambios guardados'}
            </Snackbar>
        </>
    );
}
