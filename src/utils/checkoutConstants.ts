import { PaymentMethodType } from 'types/interfaces';

export const PAYMENT_METHOD_OPTIONS: {
    type: PaymentMethodType;
    label: string;
    description: string;
}[] = [
    {
        type: 'whatsapp_quote',
        label: 'Cotización por WhatsApp',
        description: 'El cliente confirma y recibes el pedido por WhatsApp (predeterminado).',
    },
    {
        type: 'mercadopago_link',
        label: 'Pago por link de Mercado Pago',
        description: 'Comparte tu link de cobro de Mercado Pago.',
    },
    {
        type: 'bank_transfer',
        label: 'Pago por transferencia',
        description: 'Indica tus datos bancarios para transferencia.',
    },
    {
        type: 'cash_on_delivery',
        label: 'Pago contra entrega',
        description: 'El cliente paga al recibir el pedido.',
    },
];

export const DEFAULT_SHIPPING_METHOD = 'Envío nacional';

export function paymentMethodLabel(type: PaymentMethodType): string {
    return PAYMENT_METHOD_OPTIONS.find((o) => o.type === type)?.label ?? type;
}
