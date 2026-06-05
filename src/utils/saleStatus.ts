export const SALE_STATUSES = [
    'pending',
    'approved',
    'paid',
    'shipped',
    'delivered',
    'finished',
    'cancelled',
] as const

export type SaleStatus = (typeof SALE_STATUSES)[number]

export const SALE_STATUS_LABELS: Record<SaleStatus, string> = {
    pending: 'Pendiente',
    approved: 'Aprobado',
    paid: 'Pagado',
    shipped: 'Enviado',
    delivered: 'Entregado',
    finished: 'Finalizado',
    cancelled: 'Cancelado',
}

const LEGACY_STATUS_MAP: Record<string, SaleStatus> = {
    confirmed: 'approved',
    completed: 'finished',
}

export function normalizeSaleStatus(status: string): SaleStatus {
    const key = status?.toLowerCase?.() || 'pending'
    if (SALE_STATUSES.includes(key as SaleStatus)) {
        return key as SaleStatus
    }
    return LEGACY_STATUS_MAP[key] ?? 'pending'
}

export function saleStatusLabel(status: string): string {
    return SALE_STATUS_LABELS[normalizeSaleStatus(status)]
}

export function saleStatusColor(
    status: string,
): 'primary' | 'success' | 'warning' | 'danger' | 'neutral' {
    const s = normalizeSaleStatus(status)
    switch (s) {
        case 'pending':
            return 'warning'
        case 'approved':
        case 'paid':
            return 'primary'
        case 'shipped':
        case 'delivered':
            return 'success'
        case 'finished':
            return 'neutral'
        case 'cancelled':
            return 'danger'
        default:
            return 'neutral'
    }
}
