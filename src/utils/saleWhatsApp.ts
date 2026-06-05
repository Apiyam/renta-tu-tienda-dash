import type { ISale, ISaleItem } from 'types/interfaces';
import { convertToFormatMoney } from 'utils/Utils';
import { saleStatusLabel } from 'utils/saleStatus';

export function cleanWhatsAppPhone(value: string): string {
    return String(value || '').replace(/\D/g, '');
}

export function whatsAppUrl(phone: string, message?: string): string {
    const digits = cleanWhatsAppPhone(phone);
    if (!message) return `https://wa.me/${digits}`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppToCustomer(phone: string, message?: string) {
    window.open(whatsAppUrl(phone, message), '_blank', 'noopener,noreferrer');
}

function formatSaleDate(value?: string) {
    if (!value) return '';
    return new Intl.DateTimeFormat('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short',
    }).format(new Date(value));
}

export function buildSaleCustomerMessage(
    sale: ISale,
    items: ISaleItem[],
    businessName: string,
    extraNote?: string,
): string {
    const lines: string[] = [
        `Hola ${sale.customer_name},`,
        '',
        `Te escribimos desde *${businessName}* sobre tu pedido #${sale.id} (${formatSaleDate(sale.created_at)}).`,
        '',
        `*Estado del pedido:* ${saleStatusLabel(String(sale.status))}`,
        '',
        '*Productos:*',
    ];

    items.forEach((item, index) => {
        lines.push(
            `${index + 1}. ${item.product_title} — ${item.quantity} x ${convertToFormatMoney(Number(item.unit_price))}`,
        );
        if (Number(item.line_total) > 0) {
            lines.push(`   Subtotal: ${convertToFormatMoney(Number(item.line_total))}`);
        }
    });

    lines.push('');
    lines.push(`*Subtotal:* ${convertToFormatMoney(Number(sale.subtotal))}`);
    if (Number(sale.shipping_cost) > 0) {
        lines.push(
            `*Envio (${sale.shipping_method_name || 'Envio'}):* +${convertToFormatMoney(Number(sale.shipping_cost))}`,
        );
    } else if (sale.shipping_method_name) {
        lines.push(`*Envio:* ${sale.shipping_method_name}`);
    }
    lines.push(`*Total:* ${convertToFormatMoney(Number(sale.total))}`);
    lines.push(`*Forma de pago:* ${sale.payment_method_label || sale.payment_method_type}`);

    if (extraNote?.trim()) {
        lines.push('', extraNote.trim());
    }

    return lines.join('\n');
}
