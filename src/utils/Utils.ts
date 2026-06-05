export function convertToFriendlyUrl(url: string): string {
    return url
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Elimina acentos
        .replace(/[^a-z0-9\s-]/g, '') // Elimina caracteres especiales
        .replace(/\s+/g, '-') // Reemplaza espacios con guiones
        .replace(/-+/g, '-') // Evita guiones múltiples
        .trim(); // Elimina espacios al inicio y final
}

export function convertToFormatMoney(value: number): string {
    const amount = value.toLocaleString('es-MX', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });
    return `$${amount} MXN`;
}
