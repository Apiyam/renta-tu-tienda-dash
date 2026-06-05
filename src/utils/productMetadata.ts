export function isProductFeatured(metadata?: Record<string, unknown> | null): boolean {
    return Boolean(metadata?.featured);
}

export function applyProductFeatured<T extends { metadata?: Record<string, unknown> | null }>(
    data: T,
    featured: boolean,
): T {
    return {
        ...data,
        metadata: {
            ...(data.metadata || {}),
            featured,
        },
    };
}
