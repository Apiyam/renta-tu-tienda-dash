import { FEATURED_CATEGORY_ID } from './catalogFilters';

export type CatalogSortOption = 'default' | 'name_asc' | 'price_asc' | 'price_desc';

export const CATALOG_SORT_OPTIONS: { value: CatalogSortOption; label: string }[] = [
    { value: 'price_asc', label: 'Precio: menor a mayor' },
    { value: 'default', label: 'Precio: mayor a menor' },
    { value: 'name_asc', label: 'Nombre (A-Z)' },
];

export const FEATURED_CATEGORY_VALUE = FEATURED_CATEGORY_ID;

export type CatalogDefaultCategoryValue = 'all' | 'featured' | number;

export function categoryValueFromId(id: number | null): string {
    if (id === FEATURED_CATEGORY_ID) return 'featured';
    if (id == null || id <= 0) return 'all';
    return `cat-${id}`;
}

export function categoryIdFromValue(value: string): number | null {
    if (value === 'featured') return FEATURED_CATEGORY_ID;
    if (value === 'all') return null;
    if (value.startsWith('cat-')) {
        const id = Number(value.slice(4));
        return Number.isFinite(id) && id > 0 ? id : null;
    }
    const id = Number(value);
    return Number.isFinite(id) && id > 0 ? id : null;
}

export function parseCatalogFromConfig(config: unknown): {
    defaultCategoryId: number | null;
    defaultSort: CatalogSortOption;
    categoryMenuOrder: string[] | null;
} {
    const fallback = {
        defaultCategoryId: FEATURED_CATEGORY_ID as number | null,
        defaultSort: 'price_asc' as CatalogSortOption,
        categoryMenuOrder: null as string[] | null,
    };

    if (!config || typeof config !== 'object') return fallback;
    const raw = config as Record<string, unknown>;
    if (!raw.catalog || typeof raw.catalog !== 'object') return fallback;

    const catalog = raw.catalog as Record<string, unknown>;
    let defaultCategoryId: number | null = null;

    if (catalog.defaultCategoryId === 'featured' || catalog.defaultCategoryId === FEATURED_CATEGORY_ID) {
        defaultCategoryId = FEATURED_CATEGORY_ID;
    } else if (catalog.defaultCategoryId === 'all' || catalog.defaultCategoryId == null) {
        defaultCategoryId = null;
    } else {
        const id = Number(catalog.defaultCategoryId);
        defaultCategoryId = Number.isFinite(id) && id > 0 ? id : null;
    }

    const sort = String(catalog.defaultSort || 'price_asc') as CatalogSortOption;
    const defaultSort = CATALOG_SORT_OPTIONS.some((o) => o.value === sort) ? sort : 'price_asc';

    let categoryMenuOrder: string[] | null = null;
    if (Array.isArray(catalog.categoryMenuOrder)) {
        categoryMenuOrder = catalog.categoryMenuOrder.filter(
            (item): item is string => typeof item === 'string' && item.trim().length > 0,
        );
    }

    return { defaultCategoryId, defaultSort, categoryMenuOrder };
}
