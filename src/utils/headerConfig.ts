import { DEFAULT_CONFIG } from 'components/commons/constants';
import type {
    HeaderFilterMode,
    HeaderSearchMode,
    IConfig,
    IHeaderConfig,
    HeaderType,
    LogoAlign,
} from 'types/types';

export const DEFAULT_HEADER: IHeaderConfig = {
    type: 'gradient',
    gradientAngle: 145,
    gradientSaturation: 100,
    gradientStops: [
        { color: '#2f1e12', position: 0 },
        { color: '#5a3a24', position: 42 },
        { color: '#6f4a2e', position: 100 },
    ],
    solidColor: '#6f4a2e',
    imageUrl: '',
    imagePositionX: 50,
    imagePositionY: 50,
    imageScale: 100,
    imageOverlay: '#000000',
    imageOverlayOpacity: 35,
    layoutHeight: 0,
    searchMode: 'inline',
    filterMode: 'bar',
    logoSize: 56,
    logoAlign: 'left',
    showTitle: true,
    showTagline: true,
};

export const HEADER_HEIGHT_MIN = 72;
export const HEADER_HEIGHT_MAX = 280;
export const LOGO_SIZE_MIN = 32;
export const LOGO_SIZE_MAX = 96;

export const SEARCH_MODE_LABELS: Record<HeaderSearchMode, string> = {
    hidden: 'Ocultar búsqueda',
    inline: 'Barra en el header',
    icon: 'Solo ícono (expandir al tocar)',
    below: 'Barra debajo del header',
};

export const FILTER_MODE_LABELS: Record<HeaderFilterMode, string> = {
    hidden: 'Ocultar botón de filtros',
    bar: 'En el header (al hacer scroll)',
    floating: 'Botón flotante',
};

export const LOGO_ALIGN_LABELS: Record<LogoAlign, string> = {
    left: 'Izquierda',
    center: 'Centro',
    right: 'Derecha',
};

export function resolveHeaderLayout(header?: Partial<IHeaderConfig> | null) {
    const h = { ...DEFAULT_HEADER, ...header };
    return {
        layoutHeight: h.layoutHeight ?? 0,
        searchMode: (h.searchMode ?? 'inline') as HeaderSearchMode,
        filterMode: (h.filterMode ?? 'bar') as HeaderFilterMode,
        logoSize: Math.min(LOGO_SIZE_MAX, Math.max(LOGO_SIZE_MIN, h.logoSize ?? 56)),
        logoAlign: (h.logoAlign ?? 'left') as LogoAlign,
        showTitle: h.showTitle !== false,
        showTagline: h.showTagline !== false,
    };
}

export function normalizeHeaderConfig(config?: Partial<IConfig> | null): IHeaderConfig {
    const base = { ...DEFAULT_CONFIG, ...config };
    const h = config?.header;

    if (h?.type) {
        return {
            ...DEFAULT_HEADER,
            ...h,
            gradientStops: h.gradientStops?.length
                ? h.gradientStops
                : legacyGradientStops(base),
        };
    }

    return {
        ...DEFAULT_HEADER,
        type: 'gradient',
        gradientStops: legacyGradientStops(base),
        solidColor: base.primaryColor,
    };
}

function legacyGradientStops(config: IConfig) {
    return [
        { color: config.level3, position: 0 },
        { color: config.level1, position: 42 },
        { color: config.primaryColor, position: 100 },
    ];
}

function hexToRgb(hex: string) {
    const raw = hex.replace('#', '');
    const n = parseInt(raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHex(r: number, g: number, b: number) {
    return `#${[r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`;
}

function adjustSaturation(hex: string, saturationPercent: number) {
    const { r, g, b } = hexToRgb(hex);
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case rn:
                h = (gn - bn) / d + (gn < bn ? 6 : 0);
                break;
            case gn:
                h = (bn - rn) / d + 2;
                break;
            default:
                h = (rn - gn) / d + 4;
        }
        h /= 6;
    }

    const factor = saturationPercent / 100;
    const newS = Math.max(0, Math.min(1, s * factor));

    if (newS === 0) {
        const gray = Math.round(l * 255);
        return rgbToHex(gray, gray, gray);
    }

    const hue2rgb = (p: number, q: number, t: number) => {
        let tt = t;
        if (tt < 0) tt += 1;
        if (tt > 1) tt -= 1;
        if (tt < 1 / 6) return p + (q - p) * 6 * tt;
        if (tt < 1 / 2) return q;
        if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
        return p;
    };

    const q = l < 0.5 ? l * (1 + newS) : l + newS - l * newS;
    const p = 2 * l - q;
    return rgbToHex(
        hue2rgb(p, q, h + 1 / 3) * 255,
        hue2rgb(p, q, h) * 255,
        hue2rgb(p, q, h - 1 / 3) * 255,
    );
}

export function buildGradientCss(header: IHeaderConfig): string {
    const stops = (header.gradientStops ?? DEFAULT_HEADER.gradientStops!)
        .slice()
        .sort((a, b) => a.position - b.position)
        .map((stop) => {
            const color = adjustSaturation(stop.color, header.gradientSaturation ?? 100);
            return `${color} ${stop.position}%`;
        });
    return `linear-gradient(${header.gradientAngle ?? 145}deg, ${stops.join(', ')})`;
}

export type HeaderPreviewStyle = {
    background?: string;
    backgroundImage?: string;
    backgroundSize?: string;
    backgroundPosition?: string;
    backgroundRepeat?: string;
    backgroundColor?: string;
    overlay?: string;
};

export function buildHeaderPreviewStyle(config: IConfig): HeaderPreviewStyle {
    const header = normalizeHeaderConfig(config);

    if (header.type === 'solid') {
        return { background: header.solidColor ?? DEFAULT_HEADER.solidColor };
    }

    if (header.type === 'image' && header.imageUrl) {
        return buildImageHeaderLayers(header);
    }

    return { background: buildGradientCss(header) };
}

function hexToRgba(hex: string, alpha: number) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Escala: 100 = referencia. <100 encoge (shrink), >100 acerca (zoom). */
export function imageBackgroundSize(scale: number) {
    const s = scale ?? 100;
    if (s < 100) return `${s}% auto`;
    return `${s}%`;
}

export function buildImageHeaderLayers(header: IHeaderConfig): HeaderPreviewStyle {
    const scale = header.imageScale ?? 100;
    const opacity = (header.imageOverlayOpacity ?? 35) / 100;
    const overlay = header.imageOverlay ?? '#000000';
    const posX = header.imagePositionX ?? 50;
    const posY = header.imagePositionY ?? 50;
    return {
        backgroundImage: `linear-gradient(${hexToRgba(overlay, opacity)}, ${hexToRgba(overlay, opacity)}), url(${header.imageUrl})`,
        backgroundSize: `cover, ${imageBackgroundSize(scale)}`,
        backgroundPosition: `center, ${posX}% ${posY}%`,
        backgroundRepeat: 'no-repeat, no-repeat',
        backgroundColor: '#1a1a1a',
    };
}

export const IMAGE_SCALE_MIN = 40;
export const IMAGE_SCALE_MAX = 300;

export function mergeConfigWithHeader(config: IConfig, header: IHeaderConfig): IConfig {
    const next = { ...config, header };
    if (header.type === 'gradient' && header.gradientStops?.length) {
        next.level3 = header.gradientStops[0]?.color ?? next.level3;
        next.level1 = header.gradientStops[1]?.color ?? next.level1;
        next.primaryColor = header.gradientStops[header.gradientStops.length - 1]?.color ?? next.primaryColor;
    }
    if (header.type === 'solid' && header.solidColor) {
        next.primaryColor = header.solidColor;
    }
    return next;
}

export const HEADER_TYPE_LABELS: Record<HeaderType, string> = {
    gradient: 'Degradado',
    solid: 'Color sólido',
    image: 'Imagen de fondo',
};
