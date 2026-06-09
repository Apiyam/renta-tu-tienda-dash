/** Rutas del panel de administración (sin prefijo /clientes). */
const ADMIN_EXACT = new Set(['/', '/login'])

const ADMIN_PREFIXES = [
  '/mi-negocio',
  '/ventas',
  '/ubicaciones',
  '/productos-y-servicios',
  '/personalizacion-de-cuestionarios',
  '/personalizacion-de-tienda',
  '/pago-y-envio',
  '/ajustes-de-tienda',
  '/galeria-de-imagenes',
  '/cuestionario-calidad-servicio',
  '/contacto',
  '/categorias',
]

export function isAdminRoute(pathname: string): boolean {
  if (ADMIN_EXACT.has(pathname)) return true
  return ADMIN_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}

export const ADMIN_BASE_PATH = ''
