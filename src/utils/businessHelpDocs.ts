import type { ICategory } from 'types/interfaces';

export const SUPPORT_EMAIL = 'gsfo115485@gmail.com';
export const SUPPORT_WHATSAPP = '527775443825';

export type BusinessRubro = 'food' | 'retail' | 'services' | 'mixed' | 'general';

export interface HelpFaqItem {
    id: string;
    question: string;
    answer: string;
}

export interface HelpDocSection {
    title: string;
    items: HelpFaqItem[];
}

const FOOD_KEYWORDS = [
    'comida',
    'food',
    'restaur',
    'café',
    'cafe',
    'chocolate',
    'bebida',
    'panader',
    'dulce',
    'gourmet',
    'catering',
    'menu',
];
const RETAIL_KEYWORDS = [
    'ropa',
    'moda',
    'tienda',
    'regalo',
    'detalle',
    'retail',
    'articulo',
    'producto',
    'accesorio',
    'joyer',
    'calzado',
];
const SERVICE_KEYWORDS = [
    'servicio',
    'consult',
    'asesor',
    'clase',
    'curso',
    'taller',
    'spa',
    'belleza',
    'salon',
    'renta',
];

export const RUBRO_LABELS: Record<BusinessRubro, string> = {
    food: 'Alimentos y bebidas',
    retail: 'Comercio y productos',
    services: 'Servicios',
    mixed: 'Productos y servicios',
    general: 'Negocio en línea',
};

function textIncludesAny(text: string, keywords: string[]) {
    const t = text.toLowerCase();
    return keywords.some((k) => t.includes(k));
}

export function inferBusinessRubro(
    services: { type?: string; title?: string }[] = [],
    categories: Pick<ICategory, 'name'>[] = [],
): BusinessRubro {
    const names = [
        ...categories.map((c) => c.name || ''),
        ...services.map((s) => s.title || ''),
    ].join(' ');

    const productCount = services.filter((s) => s.type === 'producto').length;
    const serviceCount = services.filter((s) => s.type === 'servicio').length;

    if (textIncludesAny(names, FOOD_KEYWORDS)) return 'food';
    if (textIncludesAny(names, SERVICE_KEYWORDS) && productCount === 0) return 'services';
    if (textIncludesAny(names, RETAIL_KEYWORDS)) return 'retail';
    if (productCount > 0 && serviceCount > 0) return 'mixed';
    if (serviceCount > productCount && serviceCount > 0) return 'services';
    if (productCount > 0) return 'retail';
    return 'general';
}

function rubroTips(rubro: BusinessRubro): HelpFaqItem[] {
    switch (rubro) {
        case 'food':
            return [
                {
                    id: 'rubro-food-1',
                    question: 'Cómo mostrar productos perecederos o por temporada',
                    answer:
                        'Usa categorías por tipo (dulces, combos, temporada) y desactiva productos fuera de temporada con el interruptor activo en cada ficha. Actualiza el stock para que en la tienda aparezca "Sin existencias" cuando no haya unidades.',
                },
                {
                    id: 'rubro-food-2',
                    question: 'Pedidos y entrega en tu rubro',
                    answer:
                        'Configura métodos de envío claros ("Por cotizar", "Recolección en tienda", costo fijo por zona). En ventas, cambia el estado del pedido a Enviado o Entregado cuando salga el pedido.',
                },
                {
                    id: 'rubro-food-3',
                    question: 'Fotos que venden',
                    answer:
                        'Sube varias imágenes por producto y una galería del negocio en Mi negocio → Galería. Los clientes amplían las fotos en el catálogo.',
                },
            ];
        case 'retail':
            return [
                {
                    id: 'rubro-retail-1',
                    question: 'Organizar catálogo por categorías',
                    answer:
                        'Crea categorías (ej. Novedades, Ofertas, Por tipo) y subcategorías para que el cliente filtre rápido. Marca productos destacados desde el formulario de producto.',
                },
                {
                    id: 'rubro-retail-2',
                    question: 'Inventario sin sorpresas',
                    answer:
                        'Define stock por producto o marca "stock ilimitado". La tienda no deja agregar sin existencias; tú controlas el inventario desde el panel sin que el pedido lo descuente automáticamente.',
                },
                {
                    id: 'rubro-retail-3',
                    question: 'Precios y cotización',
                    answer:
                        'Puedes ocultar precio ("Precio a consultar") y usar pago por WhatsApp o cotización para productos personalizados.',
                },
            ];
        case 'services':
            return [
                {
                    id: 'rubro-serv-1',
                    question: 'Vender servicios en la tiendita',
                    answer:
                        'Alta cada servicio como tipo "servicio", con descripción detallada (duración, incluye, requisitos). Usa precio fijo o "a consultar" según cotices por WhatsApp.',
                },
                {
                    id: 'rubro-serv-2',
                    question: 'Agenda y seguimiento',
                    answer:
                        'Cuando llegue un pedido en Ventas, usa comentarios internos para anotar fecha acordada, anticipo o notas. Contacta al cliente con el botón de WhatsApp desde el detalle del pedido.',
                },
                {
                    id: 'rubro-serv-3',
                    question: 'Ubicación y horarios',
                    answer:
                        'Completa horarios de atención y ubicaciones en Mi negocio; se muestran en la sección Contacto de tu tiendita.',
                },
            ];
        case 'mixed':
            return [
                {
                    id: 'rubro-mix-1',
                    question: 'Separar productos y servicios',
                    answer:
                        'Usa categorías distintas para productos físicos y servicios. Así el cliente entiende qué puede llevarse al instante y qué requiere cita o cotización.',
                },
                {
                    id: 'rubro-mix-2',
                    question: 'Checkout unificado',
                    answer:
                        'Un solo carrito mezcla productos y servicios; revisa cada pedido en Ventas y confirma disponibilidad antes de marcar Aprobado o Pagado.',
                },
            ];
        default:
            return [
                {
                    id: 'rubro-gen-1',
                    question: 'Primeros pasos recomendados',
                    answer:
                        '1) Datos y slug en Mi negocio. 2) Categorías. 3) Productos con fotos. 4) Pago y envío. 5) Personaliza colores y header. 6) Comparte el enlace "Ver mi tiendita".',
                },
                {
                    id: 'rubro-gen-2',
                    question: 'Hacer crecer tu tiendita',
                    answer:
                        'Mantén descripción y redes actualizadas, sube fotos a la galería y responde pedidos cambiando el estado para que el cliente reciba mensajes claros por WhatsApp.',
                },
            ];
    }
}

export function buildHelpDocumentation(
    businessName: string,
    rubro: BusinessRubro,
    storefrontUrl?: string | null,
): HelpDocSection[] {
    const storeLink = storefrontUrl
        ? `Tu tienda pública: ${storefrontUrl}`
        : 'Configura el slug en Mi negocio para obtener el enlace de tu tiendita.';

    const platform: HelpDocSection = {
        title: 'Guía de Apiyam Tiendita',
        items: [
            {
                id: 'plat-1',
                question: 'Mi negocio — datos y presencia',
                answer:
                    'En Datos de mi negocio configura nombre, logo, slogan, descripción, WhatsApp y slug. En Ubicaciones y Galería alimentas la página Contacto de la tienda. ' +
                    storeLink,
            },
            {
                id: 'plat-2',
                question: 'Categorías, productos y servicios',
                answer:
                    'Crea categorías y subcategorías, luego alta productos o servicios con precio, varias imágenes, stock y opción de ocultar precio. Los destacados aparecen arriba del catálogo.',
            },
            {
                id: 'plat-3',
                question: 'Pago y envío',
                answer:
                    'Activa métodos de pago (Mercado Pago, transferencia, contra entrega, cotización por WhatsApp) y define envíos con nombre y precio. El cliente elige al confirmar el pedido.',
            },
            {
                id: 'plat-4',
                question: 'Personaliza tu tienda',
                answer:
                    'Ajusta colores, header (gradiente, imagen, búsqueda, filtros), botón de carrito y fondo del catálogo. Usa la vista previa antes de guardar.',
            },
            {
                id: 'plat-5',
                question: 'Ventas y pedidos',
                answer:
                    'Cada pedido desde la tiendita aparece en Ventas. Abre el detalle para ver cliente, productos, envío, cambiar estado (Pendiente → Finalizado o Cancelado), agregar comentarios internos y escribir al cliente por WhatsApp.',
            },
            {
                id: 'plat-6',
                question: 'Ver mi tiendita',
                answer:
                    'Desde el menú lateral abre el enlace de tu catálogo público. Compártelo en redes; los clientes compran sin entrar al panel de administración.',
            },
        ],
    };

    const rubroSection: HelpDocSection = {
        title: `Consejos para ${RUBRO_LABELS[rubro]}`,
        items: rubroTips(rubro),
    };

    const intro: HelpDocSection = {
        title: businessName ? `Ayuda para ${businessName}` : 'Centro de ayuda',
        items: [
            {
                id: 'intro-1',
                question: '¿Qué es este panel?',
                answer:
                    'Es el administrador de tu tiendita Apiyam: aquí configuras catálogo, apariencia, pagos, envíos y das seguimiento a pedidos. Los clientes solo ven la tienda pública.',
            },
            {
                id: 'intro-2',
                question: 'Tu rubro detectado',
                answer:
                    `Según tus categorías y productos, te mostramos tips para "${RUBRO_LABELS[rubro]}". Si cambias tu catálogo, los consejos se actualizan al abrir ayuda de nuevo.`,
            },
        ],
    };

    return [intro, platform, rubroSection];
}
