export function sortByCatalogPriority<T extends { sort_order?: number | null; name: string }>(
    items: T[],
): T[] {
    return [...items].sort((a, b) => {
        const aOrder = a.sort_order;
        const bOrder = b.sort_order;
        const aHasOrder = aOrder != null && Number.isFinite(aOrder);
        const bHasOrder = bOrder != null && Number.isFinite(bOrder);

        if (aHasOrder && bHasOrder && aOrder !== bOrder) return aOrder - bOrder;
        if (aHasOrder && !bHasOrder) return -1;
        if (!aHasOrder && bHasOrder) return 1;

        return a.name.localeCompare(b.name, 'es', { sensitivity: 'base' });
    });
}

export function assignCatalogPriority<T>(items: T[]): (T & { sort_order: number })[] {
    return items.map((item, index) => ({ ...item, sort_order: index }));
}

export function reorderList<T>(items: T[], fromIndex: number, toIndex: number): T[] {
    const next = [...items];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    return next;
}
