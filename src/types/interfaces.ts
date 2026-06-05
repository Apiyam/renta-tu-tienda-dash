import { ILocation, ISocial, IConfig, IHour, IMetric } from "./types"

export interface ICompany {
    "id": number,
    "name": string,
    "logo": string,
    "slogan": string,
    "description": string,
    "fb": string,
    "ig": string,
    "tt": string,
    "whatsapp": string,
    "email": string,
    "contact": string,
    "apiyam_url": string,
    "slug"?: string | null,
    "config": IConfig,
    "metrics": IMetric[]
}

export interface ITrip {
    "id": number,
    "title": string,
    "category": string,
    "image": string,
    "url": string | undefined,
    "company": string | undefined,
    "liked": boolean | undefined,
    "rareFind": boolean | undefined,
    "almostSold": boolean | false,
    "companyName": string | ""
}

export type PaymentMethodType =
    | 'mercadopago_link'
    | 'bank_transfer'
    | 'cash_on_delivery'
    | 'whatsapp_quote';

export interface IPaymentMethodConfig {
    mercadopago_url?: string;
    bank_details?: string;
}

export interface IPaymentMethod {
    id: number;
    business_id: number;
    method_type: PaymentMethodType;
    label: string;
    is_enabled: boolean;
    is_default: boolean;
    config: IPaymentMethodConfig;
    sort_order?: number;
}

export interface IShippingMethod {
    id: number;
    business_id: number;
    name: string;
    price?: number;
    is_default: boolean;
    is_active: boolean;
    sort_order?: number;
}

export interface ISaleItem {
    id?: number;
    sale_id?: number;
    service_id?: number | null;
    product_title: string;
    quantity: number;
    unit_price: number;
    line_total: number;
}

export interface ISaleComment {
    id: number;
    sale_id: number;
    body: string;
    created_at?: string;
}

export interface ISale {
    id: number;
    business_id: number;
    customer_name: string;
    customer_whatsapp: string;
    payment_method_type: PaymentMethodType;
    payment_method_label?: string | null;
    shipping_method_name?: string | null;
    status:
        | 'pending'
        | 'approved'
        | 'paid'
        | 'shipped'
        | 'delivered'
        | 'finished'
        | 'cancelled'
        | 'confirmed'
        | 'completed';
    subtotal: number;
    shipping_cost?: number;
    total: number;
    notes?: string | null;
    created_at?: string;
    items?: ISaleItem[];
    comments?: ISaleComment[];
}

export interface IService {
    id: number,
    title: string,
    type: string,
    business_id: number,
    description: string,
    image: string,
    price: number,
    hidePrice: boolean,
    category_id?: number | null,
    subcategory_id?: number | null,
    sku?: string | null,
    is_active?: boolean,
    stock_quantity?: number | null,
    is_unlimited_stock?: boolean,
    options?: any,
    metadata?: any
}

export interface ICategory {
    id: number;
    business_id: number;
    name: string;
    slug: string;
    description?: string | null;
    sort_order?: number;
    is_active?: boolean;
}

export interface ISubcategory {
    id: number;
    business_id: number;
    category_id: number;
    name: string;
    slug: string;
    description?: string | null;
    sort_order?: number;
    is_active?: boolean;
}


export interface CompanyData {
    id: number,
    apiyamUrl: string;
    name: string,
    logo: string,
    slogan: string,
    description: string,
    whatsapp: string,
    website: string,
    email: string,
    contact: string,
    socials: ISocial,
    services: IService[],
    locations: ILocation[],
    hours: IHour[],
    metrics: IMetric[],
    slides: IImage[],
    config: IConfig
}

export interface IImage {
    id?: number,
    business_id: number,
    image_url: string,
    order: number,
    uploaded?: boolean
}