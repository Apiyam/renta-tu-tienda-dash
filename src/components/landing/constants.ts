export const BRAND_NAME = 'Renta tu tienda';

/** Fotografía real (Unsplash) — negocios locales: taquería, belleza, calzado */
export const landingPhotos = {
  /** Taquería / comida local */
  hero: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1800&q=85',
  heroAccent: 'https://images.unsplash.com/photo-1565291143941-4c3f21e7251b?auto=format&fit=crop&w=800&q=85',
  counter: 'https://images.unsplash.com/photo-1624306046545-73e00d9e6f4f?auto=format&fit=crop&w=1200&q=85',
  /** Tiendita de maquillaje y cosmética */
  artisan: 'https://images.unsplash.com/photo-1596755389378-d70a57a096f0?auto=format&fit=crop&w=1200&q=85',
  /** Zapatería / calzado */
  boutique: 'https://images.unsplash.com/photo-1460353581641-37baddab0a0d?auto=format&fit=crop&w=1200&q=85',
  mobile: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85',
  team: 'https://images.unsplash.com/photo-1556740758-90ede504c252?auto=format&fit=crop&w=1200&q=85',
  cta: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=1400&q=85',
} as const;

export const hero = {
  eyebrow: 'Venta digital con la cara de tu negocio',
  title: 'Convierte conversaciones\nen pedidos que sí cierras',
  subtitle:
    'Un enlace con tu marca donde el cliente elige, confirma y te escribe por WhatsApp con el pedido armado. Tú mantienes el trato cercano; nosotros el orden.',
  cta: 'Publicar mi tienda',
  ctaSecondary: 'Conocer planes',
  accentCaption: 'Taquerías, tienditas y boutiques de barrio',
};

export const stats = [
  { value: '5 min', label: 'para tener tu enlace activo' },
  { value: '1', label: 'lugar para catálogo, pedidos y seguimiento' },
  { value: '24/7', label: 'tu vitrina trabajando por ti' },
];

export const editorialSection = {
  eyebrow: 'Por qué importa',
  title: 'Más ventas empiezan\ncon más claridad',
  intro:
    'Tus clientes ya te escriben. La diferencia está en cómo recibes el pedido, cómo cobras y cómo das seguimiento sin perder el hilo.',
};

export const editorialStories = [
  {
    id: 'counter',
    kicker: 'Taquería y fondas',
    title: 'Menú claro, pedidos sin enredo en el mostrador',
    body: 'Tacos, paquetes y extras bien presentados. Tu cliente arma el pedido desde el celular y tú lo recibes listo para cocinar, cobrar y mandar — sin perder mensajes en el chat.',
    photo: landingPhotos.counter,
    photoAlt: 'Interior de taquería o restaurante local',
    align: 'left' as const,
  },
  {
    id: 'artisan',
    kicker: 'Belleza y cosmética',
    title: 'Tu tiendita de maquillaje, ordenada y lista para vender',
    body: 'Tonos, kits y marcas que manejas, con fotos reales y precios bajo tu criterio. Ideal para recomendar por chat y cerrar venta con catálogo profesional.',
    photo: landingPhotos.artisan,
    photoAlt: 'Anaqueles de productos de maquillaje en tienda local',
    align: 'right' as const,
  },
  {
    id: 'boutique',
    kicker: 'Calzado y moda',
    title: 'Zapatería con vitrina que invita a elegir',
    body: 'Modelos, tallas y promociones visibles en un solo enlace. El cliente consulta, pide y tú confirmas disponibilidad como en tu piso de venta.',
    photo: landingPhotos.boutique,
    photoAlt: 'Interior de zapatería con calzado en exhibición',
    align: 'left' as const,
  },
];

export const pillars = [
  'WhatsApp con el pedido ya estructurado',
  'Cobro y envío según tu operación',
  'Seguimiento de ventas desde un solo panel',
];

export const howItWorksSection = {
  eyebrow: 'Implementación',
  title: 'De la idea al primer pedido\nen una tarde',
};

export const steps = [
  {
    step: '01',
    title: 'Define tu presencia',
    text: 'Nombre, logo y el enlace que compartirás en redes, etiquetas o con clientes frecuentes.',
    photo: landingPhotos.team,
  },
  {
    step: '02',
    title: 'Carga tu oferta',
    text: 'Productos, fotos, precios y existencias desde el celular. Actualiza cuando cambie tu inventario o tu promoción.',
    photo: landingPhotos.mobile,
  },
  {
    step: '03',
    title: 'Abre el canal de pedidos',
    text: 'Comparte el link. El cliente compra; tú confirmas, das seguimiento y cierras la venta con confianza.',
    photo: landingPhotos.heroAccent,
  },
];

export const pricingSection = {
  eyebrow: 'Planes',
  title: 'Invierte en un canal\nque te representa',
  subtitle:
    'Una tarifa clara por tener tu tienda activa, con las herramientas para vender y dar seguimiento sin sumar complejidad a tu día.',
};

export const plans = [
  {
    id: 'monthly',
    name: 'Plan mensual',
    price: 199,
    period: 'mes',
    highlight: false,
    perks: [
      'Tiendita con identidad de marca',
      'Pedidos organizados y panel de ventas',
      'Métodos de pago y envío a tu medida',
      'Soporte por correo',
    ],
  },
  {
    id: 'annual',
    name: 'Plan anual',
    price: 1910,
    period: 'año',
    highlight: true,
    badge: 'Recomendado',
    savings: 'Mejor costo frente al pago mensual',
    perks: [
      'Todo lo incluido en el plan mensual',
      'Acceso prioritario a nuevas funciones',
      'Un solo pago para todo el año',
      'Pensado para negocios con venta constante',
      'Facturación disponible',
    ],
  },
];

export const ctaSection = {
  title: 'Tu próximo pedido\npuede empezar hoy',
  subtitle:
    'Publica tu tienda, comparte el enlace y ofrece una experiencia de compra clara. {brand} está listo cuando tú lo estés.',
  button: 'Empezar ahora',
};

export const faqs = [
  {
    q: '¿Qué necesito para empezar?',
    a: 'Tu información de negocio y lo que ya vendes hoy. Si manejas WhatsApp y fotos de tus productos, tienes todo para arrancar.',
  },
  {
    q: '¿Puedo ajustar precios, fotos y disponibilidad?',
    a: 'Sí, en cualquier momento. Los cambios se reflejan al instante para quien visita tu tienda.',
  },
  {
    q: '¿Cómo llegan los pedidos?',
    a: 'El cliente confirma con su nombre y WhatsApp. Recibes un mensaje con productos, totales y forma de pago para responder y cerrar con seguridad.',
  },
  {
    q: '¿Funciona si ya vendo solo por chat?',
    a: 'Precisamente. Mantienes WhatsApp como canal principal, pero con pedidos más claros y menos fricción para ti y para tu cliente.',
  },
];
