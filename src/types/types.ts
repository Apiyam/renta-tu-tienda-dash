export type Bus = {
    id: number;
    name: string;
    rows: number;
    columns: number;
    seatsPerColumn: number;
};

export type ILocation = {
    id: number;
    name: string;
    street: string;
    phone: string;
    email: string;
    website: string;
    business_id: number;
}

export type HeaderType = 'gradient' | 'solid' | 'image';

/** Búsqueda: oculta, barra en header, solo ícono o barra debajo del header */
export type HeaderSearchMode = 'hidden' | 'inline' | 'icon' | 'below';

/** Filtros: ocultos, barra en header al hacer scroll, o botón flotante */
export type HeaderFilterMode = 'hidden' | 'bar' | 'floating';

export type LogoAlign = 'left' | 'center' | 'right';

export interface IGradientStop {
    color: string;
    position: number;
}

export interface IHeaderConfig {
    type: HeaderType;
    gradientAngle?: number;
    gradientSaturation?: number;
    gradientStops?: IGradientStop[];
    solidColor?: string;
    imageUrl?: string;
    imagePositionX?: number;
    imagePositionY?: number;
    imageScale?: number;
    imageOverlay?: string;
    imageOverlayOpacity?: number;
    /** Altura mínima del header en px (0 = automática) */
    layoutHeight?: number;
    searchMode?: HeaderSearchMode;
    filterMode?: HeaderFilterMode;
    logoSize?: number;
    logoAlign?: LogoAlign;
    showTitle?: boolean;
    showTagline?: boolean;
}

export type CatalogSortOption = 'default' | 'name_asc' | 'price_asc' | 'price_desc';

export interface ICatalogSettings {
    /** null = todos, -1 = destacados, >0 = id de categoría */
    defaultCategoryId?: number | null | 'all' | 'featured';
    defaultSort?: CatalogSortOption;
    /** Orden del menú: 'featured', 'all', 'cat-{id}' */
    categoryMenuOrder?: string[];
}

export type IConfig = {
    primaryColor: string;
    level1: string;
    level2: string;
    level3: string;
    secondaryFontColor: string;
    tertiaryFontColor: string;
    strongColor: string;
    /** Color de precios en catálogo y detalle */
    priceColor?: string;
    /** Fondo del botón "Agregar al carrito" */
    cartButtonColor?: string;
    /** Mostrar enlace a WhatsApp en el menú inferior de la tienda */
    showWhatsAppNav?: boolean;
    /** Color de fondo sólido del catálogo (tiendita) */
    pageBackgroundColor?: string;
    header?: IHeaderConfig;
    catalog?: ICatalogSettings;
}

export type ISocial = {
    id: number;
    business_id: number;
    fb: string;
    ig: string;
    tt: string;
    lk: string;
    yt: string;
    other: string;
}

export type IBusinessHours = {
    id: number;
    business_id: number;
    hours: IHour[];
}

export type IHour = {
    day: string;
    start: string;
    end: string;
    isOpen: boolean;
}

export type IMetric = {
    id?: number;
    business_id: number;
    description: string;
    metric: string;
}