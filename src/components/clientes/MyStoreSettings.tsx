import { useEffect, useMemo, useState } from 'react';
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
import { CheckCircle, SortOutlined, StorefrontOutlined, TuneOutlined } from '@mui/icons-material';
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
import CategoryPriorityList, { PriorityItem } from './CategoryPriorityList';
import LoadingInformation from './LoadingInformation';

const MENU_KEY_FEATURED = 'featured';
const MENU_KEY_ALL = 'all';

function buildDefaultMenuItems(categories: ICategory[]): PriorityItem[] {
    const items: PriorityItem[] = [
        { id: MENU_KEY_FEATURED, name: 'Destacados' },
        { id: MENU_KEY_ALL, name: 'Todos los productos' },
    ];
    for (const category of sortByCatalogPriority(categories)) {
        items.push({ id: `cat-${category.id}`, name: category.name });
    }
    return items;
}

function resolveMenuItems(
    configured: string[] | null,
    categories: ICategory[],
): PriorityItem[] {
    const defaults = buildDefaultMenuItems(categories);
    const byKey = new Map(defaults.map((item) => [String(item.id), item]));
    if (!configured?.length) return defaults;

    const seen = new Set<string>();
    const result: PriorityItem[] = [];

    for (const key of configured) {
        const item = byKey.get(key);
        if (item && !seen.has(key)) {
            result.push(item);
            seen.add(key);
        }
    }

    for (const item of defaults) {
        const key = String(item.id);
        if (!seen.has(key)) result.push(item);
    }

    return result;
}

export default function MyStoreSettings() {
    const { business, updateBusiness } = useBusiness();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [categories, setCategories] = useState<ICategory[]>([]);
    const [defaultCategory, setDefaultCategory] = useState('featured');
    const [defaultSort, setDefaultSort] = useState(CATALOG_SORT_OPTIONS[0].value);
    const [menuItems, setMenuItems] = useState<PriorityItem[]>([]);
    const [snackbar, setSnackbar] = useState({ open: false, message: '' });

    const orderedCategories = useMemo(
        () => sortByCatalogPriority(categories.filter((category) => category.is_active !== false)),
        [categories],
    );

    useEffect(() => {
        const load = async () => {
            if (!business?.id) return;
            setLoading(true);
            const cats = ((await query('category', 'business_id', business.id)) || []) as ICategory[];
            const activeCategories = sortByCatalogPriority(
                cats.filter((category) => category.is_active !== false),
            );
            setCategories(activeCategories);

            const mergedConfig = { ...DEFAULT_CONFIG, ...(business.config || {}) };
            const catalog = parseCatalogFromConfig(mergedConfig);
            setDefaultCategory(categoryValueFromId(catalog.defaultCategoryId));
            setDefaultSort(catalog.defaultSort);
            setMenuItems(resolveMenuItems(catalog.categoryMenuOrder, activeCategories));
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
                categoryMenuOrder: menuItems.map((item) => String(item.id)),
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
                    <Typography level="title-md">Categoría principal</Typography>
                </Stack>
                <Typography level="body-sm" sx={{ mb: 2 }}>
                    Al abrir tu tiendita, los clientes irán directo a esta categoría. Elige
                    &quot;Todos los productos&quot; si prefieres mostrar el catálogo completo al
                    entrar.
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <FormControl>
                    <FormLabel>Categoría al entrar a la tienda</FormLabel>
                    <Select
                        value={defaultCategory}
                        onChange={(_, value) => {
                            if (value != null) setDefaultCategory(String(value));
                        }}
                    >
                        <Option value="all">Todos los productos</Option>
                        <Option value="featured">Destacados</Option>
                        {orderedCategories.map((category) => (
                            <Option key={category.id} value={`cat-${category.id}`}>
                                {category.name}
                            </Option>
                        ))}
                    </Select>
                </FormControl>
            </Card>

            <Card>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <SortOutlined color="primary" />
                    <Typography level="title-md">Orden en menú de categorías</Typography>
                </Stack>
                <Typography level="body-sm" sx={{ mb: 2 }}>
                    Arrastra para definir dónde aparecen Destacados, Todos y cada categoría en el
                    menú del catálogo. Destacados solo se muestra si tienes productos marcados como
                    destacados.
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <CategoryPriorityList
                    items={menuItems}
                    emptyLabel="Agrega categorías para ordenar el menú."
                    onReorder={setMenuItems}
                />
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
