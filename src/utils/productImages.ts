type ProductImageSource = {
  image?: string | null
  metadata?: { images?: unknown } | null
}

export function getProductImages(source: ProductImageSource): string[] {
  const fromMeta = source.metadata?.images
  if (Array.isArray(fromMeta)) {
    const list = fromMeta.filter((url): url is string => typeof url === 'string' && url.trim().length > 0)
    if (list.length > 0) return list
  }
  if (source.image?.trim()) return [source.image]
  return []
}

export function applyProductImages<T extends { image?: string; metadata?: Record<string, unknown> | null }>(
  data: T,
  images: string[],
): T {
  const clean = images.filter((url) => url.trim().length > 0)
  return {
    ...data,
    image: clean[0] ?? '',
    metadata: {
      ...(data.metadata || {}),
      images: clean,
    },
  }
}
