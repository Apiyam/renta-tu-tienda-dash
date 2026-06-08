import { useEffect, useState } from 'react';
import {
    Box,
    Button,
    Card,
    Divider,
    FormControl,
    FormLabel,
    Option,
    Select,
    Snackbar,
    Stack,
    Typography,
} from '@mui/joy';
import { CheckCircle, StorefrontOutlined, TuneOutlined } from '@mui/icons-material';
import { useBusiness } from 'hooks/useBusiness';
import { query } from 'lib/supabase';
import { DEFAULT_CONFIG } from 'components/commons/constants';
import { ICategory } from 'types/interfaces';
import { IConfig } from 'types/types';
import {
    CATALOG_SORT_OPTIONS,
    categoryIdFromValue,
    categoryValueFromId,
    parseCatalogFromConfig,
} from 'utils/catalogConstants';
import { sortByCatalogPriority } from 'utils/catalogOrder';
import LoadingInformation from './LoadingInformation';

export default function MyStoreSettings() {
    const { business, updateBusiness } = useBusiness();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [categories, setCategories] = useState<ICategory[]>([]);
    const [defaultCategory, setDefaultCategory] = useState('featured');
    const [defaultSort, setDefaultSort] = useState(CATALOG_SORT_OPTIONS[0].value);
    const [snackbar, setSnackbar] = useState({ open: false, message: '' });

    useEffect(() => {
        const load = async () => {
            if (!business?.id) return;
            setLoading(true);
            const cats = ((await query('category', 'business_id', business.id)) || []) as ICategory[];
            setCategories(
                sortByCatalogPriority(cats.filter((c) => c.is_active !== false)),
            );

            const mergedConfig = { ...DEFAULT_CONFIG, ...(business.config || {}) };
            const catalog = parseCatalogFromConfig(mergedConfig);
            setDefaultCategory(categoryValueFromId(catalog.defaultCategoryId));
            setDefaultSort(catalog.defaultSort);
            setLoading(false);
        };
        load();
    }, [business]);

    if (!business || loading) {
        return (
            <LoadingInformation
                title="Cargando..."
                description="Preparando ajustes de la tiendita..."
            />
        );
    }

    const save = async () => {
        setSaving(true);
        const baseConfig = { ...DEFAULT_CONFIG, ...(business.config || {}) } as IConfig;
        const payload: IConfig = {
            ...baseConfig,
            catalog: {
                defaultCategoryId: categoryIdFromValue(defaultCategory),
                defaultSort: defaultSort,
            },
        };
        await updateBusiness({ ...business, config: payload });
        setSaving(false);
        setSnackbar({ open: true, message: 'Ajustes de tienda guardados' });
    };

    return (
        <Stack spacing={2}>
            <Card>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <StorefrontOutlined color="primary" />
                    <Typography level="title-md">Vista inicial del catálogo</Typography>
                </Stack>
                <Typography level="body-sm" sx={{ mb: 2 }}>
                    Elige qué categoría verán tus clientes al abrir la tiendita por primera vez.
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <FormControl>
                    <FormLabel>Categoría por defecto</FormLabel>
                    <Select
                        value={defaultCategory}
                        onChange={(_, value) => {
                            if (value != null) setDefaultCategory(String(value));
                        }}
                    >
                        <Option value="all">Todos los productos</Option>
                        <Option value="featured">Destacados</Option>
                        {categories.map((category) => (
                            <Option key={category.id} value={`cat-${category.id}`}>
                                {category.name}
                            </Option>
                        ))}
                    </Select>
                </FormControl>
            </Card>

            <Card>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <TuneOutlined color="primary" />
                    <Typography level="title-md">Ordenamiento de productos</Typography>
                </Stack>
                <Typography level="body-sm" sx={{ mb: 2 }}>
                    Define cómo se ordenan los productos en el catálogo cuando el cliente entra a la tienda.
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <FormControl>
                    <FormLabel>Orden por defecto</FormLabel>
                    <Select
                        value={defaultSort}
                        onChange={(_, value) => {
                            if (value) setDefaultSort(value as typeof defaultSort);
                        }}
                    >
                        {CATALOG_SORT_OPTIONS.map((option) => (
                            <Option key={option.value} value={option.value}>
                                {option.label}
                            </Option>
                        ))}
                    </Select>
                </FormControl>
            </Card>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button loading={saving} onClick={save}>
                    Guardar ajustes
                </Button>
            </Box>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() => setSnackbar({ open: false, message: '' })}
                color="success"
                variant="soft"
                startDecorator={<CheckCircle />}
            >
                {snackbar.message}
            </Snackbar>
        </Stack>
    );
}
