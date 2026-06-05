import { IPaymentMethod, IShippingMethod } from 'types/interfaces';
import { PAYMENT_METHOD_OPTIONS, DEFAULT_SHIPPING_METHOD } from 'utils/checkoutConstants';
import { insertAndReturn, query } from 'pages/api/supabase';

export async function seedCheckoutDefaults(businessId: number) {
    const existing = await query('business_payment_method', 'business_id', businessId);
    if (existing && existing.length > 0) return;

    for (const option of PAYMENT_METHOD_OPTIONS) {
        await insertAndReturn('business_payment_method', {
            business_id: businessId,
            method_type: option.type,
            label: option.label,
            is_enabled: option.type === 'whatsapp_quote',
            is_default: option.type === 'whatsapp_quote',
            sort_order: PAYMENT_METHOD_OPTIONS.indexOf(option),
            config: {},
        });
    }

    await insertAndReturn('business_shipping_method', {
        business_id: businessId,
        name: DEFAULT_SHIPPING_METHOD,
        price: 0,
        is_default: true,
        is_active: true,
        sort_order: 0,
    });
}

export async function ensureCheckoutDefaults(businessId: number): Promise<{
    paymentMethods: IPaymentMethod[];
    shippingMethods: IShippingMethod[];
}> {
    await seedCheckoutDefaults(businessId);
    const paymentMethods = (await query('business_payment_method', 'business_id', businessId)) || [];
    const shippingMethods = (await query('business_shipping_method', 'business_id', businessId)) || [];
    return { paymentMethods, shippingMethods };
}
