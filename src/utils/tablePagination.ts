export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function getTotalPages(totalItems: number, pageSize: number): number {
    if (pageSize <= 0 || totalItems <= 0) return 1;
    return Math.max(1, Math.ceil(totalItems / pageSize));
}

export function paginateSlice<T>(items: T[], page: number, pageSize: number): T[] {
    const totalPages = getTotalPages(items.length, pageSize);
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    return items.slice(start, start + pageSize);
}

export function clampPage(page: number, totalItems: number, pageSize: number): number {
    return Math.min(Math.max(1, page), getTotalPages(totalItems, pageSize));
}
