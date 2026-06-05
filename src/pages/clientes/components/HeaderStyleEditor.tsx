import { useRef, useState } from 'react';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import IconButton from '@mui/joy/IconButton';
import Input from '@mui/joy/Input';
import Radio from '@mui/joy/Radio';
import RadioGroup from '@mui/joy/RadioGroup';
import Slider from '@mui/joy/Slider';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import AddRounded from '@mui/icons-material/AddRounded';
import DeleteOutline from '@mui/icons-material/DeleteOutline';
import ImageOutlined from '@mui/icons-material/ImageOutlined';
import { uploadFile } from 'pages/api/fileServer';
import type { IConfig, IHeaderConfig, HeaderType } from 'types/types';
import {
    DEFAULT_HEADER,
    HEADER_TYPE_LABELS,
    IMAGE_SCALE_MAX,
    IMAGE_SCALE_MIN,
    buildHeaderPreviewStyle,
    resolveHeaderLayout,
} from 'utils/headerConfig';
import { ICompany } from 'types/interfaces';
import { HeaderImageFramer } from './HeaderImageFramer';
import HeaderLayoutEditor from './HeaderLayoutEditor';
import HeaderHeightControl from './HeaderHeightControl';
import SearchRounded from '@mui/icons-material/SearchRounded';
import TuneRounded from '@mui/icons-material/TuneRounded';
import ShareOutlined from '@mui/icons-material/ShareOutlined';

interface HeaderStyleEditorProps {
    business: ICompany;
    config: IConfig;
    onChange: (config: IConfig) => void;
}

export function HeaderPreview({ business, config }: { business: ICompany; config: IConfig }) {
    const style = buildHeaderPreviewStyle(config);
    const layout = resolveHeaderLayout(config.header);
    const logoPx = layout.logoSize;
    const fixedHeight = layout.layoutHeight > 0 ? layout.layoutHeight : undefined;

    const logoEl = business.logo ? (
        <Box
            component="img"
            src={business.logo}
            alt=""
            sx={{
                width: logoPx,
                height: logoPx,
                borderRadius: 'md',
                objectFit: 'contain',
                bgcolor: 'rgba(255,255,255,0.12)',
                flexShrink: 0,
            }}
        />
    ) : (
        <Box
            sx={{
                width: logoPx,
                height: logoPx,
                borderRadius: 'md',
                bgcolor: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                typography: 'title-md',
                flexShrink: 0,
            }}
        >
            {(business.name || 'T').charAt(0)}
        </Box>
    );

    const titleBlock =
        layout.showTitle || layout.showTagline ? (
            <Box sx={{ minWidth: 0, flex: layout.logoAlign === 'center' ? 0 : 1 }}>
                {layout.showTitle ? (
                    <Typography level="title-sm" sx={{ color: 'inherit' }} noWrap>
                        {business.name || 'Vista previa'}
                    </Typography>
                ) : null}
                {layout.showTagline ? (
                    <Typography level="body-xs" sx={{ color: config.secondaryFontColor }} noWrap>
                        {business.slogan || 'Eslogan de tu tienda'}
                    </Typography>
                ) : null}
            </Box>
        ) : null;

    return (
        <>
            <Box sx={{ ...style, color: config.tertiaryFontColor }}>
                <Box
                    sx={{
                        minHeight: fixedHeight,
                        height: fixedHeight,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        px: 2,
                        py: fixedHeight ? 0 : 1.5,
                        overflow: 'hidden',
                    }}
                >
                    <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent={
                            layout.logoAlign === 'center' ? 'center' : 'space-between'
                        }
                        spacing={1.5}
                        sx={{ position: 'relative', width: '100%' }}
                    >
                        {layout.logoAlign === 'center' ? (
                            <Stack alignItems="center" spacing={0.5} sx={{ width: '100%' }}>
                                {logoEl}
                                {titleBlock}
                            <ShareOutlined
                                sx={{
                                    position: 'absolute',
                                    right: 0,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    fontSize: 22,
                                    opacity: 0.9,
                                }}
                            />
                            </Stack>
                        ) : (
                            <>
                                <Stack
                                    direction="row"
                                    spacing={1.5}
                                    alignItems="center"
                                    sx={{
                                        flex: 1,
                                        minWidth: 0,
                                        flexDirection:
                                            layout.logoAlign === 'right' ? 'row-reverse' : 'row',
                                    }}
                                >
                                    {logoEl}
                                    {titleBlock}
                                </Stack>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                    {layout.searchMode === 'icon' ? (
                                        <SearchRounded sx={{ fontSize: 20, opacity: 0.85 }} />
                                    ) : null}
                                    <ShareOutlined sx={{ fontSize: 22, opacity: 0.9, flexShrink: 0 }} />
                                </Stack>
                            </>
                        )}
                    </Stack>
                </Box>
                {layout.searchMode === 'inline' ? (
                    <Box sx={{ px: 2, pb: 1.5 }}>
                        <Box
                            sx={{
                                height: 36,
                                borderRadius: 'xl',
                                bgcolor: 'rgba(255,255,255,0.92)',
                                display: 'flex',
                                alignItems: 'center',
                                px: 1.5,
                                gap: 1,
                                color: 'neutral.700',
                            }}
                        >
                            <SearchRounded sx={{ fontSize: 18, opacity: 0.6 }} />
                            <Typography level="body-xs">Buscar productos...</Typography>
                        </Box>
                    </Box>
                ) : null}
                {layout.filterMode === 'bar' ? (
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ px: 2, pb: 1 }}>
                        <TuneRounded sx={{ fontSize: 16 }} />
                        <Typography level="body-xs">Filtros (al hacer scroll)</Typography>
                    </Stack>
                ) : null}
            </Box>
            {layout.searchMode === 'below' ? (
                <Box
                    sx={{
                        py: 1,
                        px: 1.5,
                        bgcolor: 'background.surface',
                        borderTop: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                    }}
                >
                    <SearchRounded sx={{ fontSize: 18, opacity: 0.5 }} />
                    <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                        Buscar productos...
                    </Typography>
                </Box>
            ) : null}
        </>
    );
}

export function HeaderPreviewPanel({ business, config }: { business: ICompany; config: IConfig }) {
    const layout = resolveHeaderLayout(config.header);

    return (
        <Box
            sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 'lg',
                overflow: 'hidden',
                bgcolor: 'background.level1',
                boxShadow: 'sm',
            }}
        >
            <Box
                sx={{
                    px: 1.5,
                    py: 1,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.surface',
                }}
            >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography level="title-sm">Vista previa</Typography>
                    <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                        {layout.layoutHeight > 0 ? `${layout.layoutHeight}px` : 'Altura auto'}
                    </Typography>
                </Stack>
                <Typography level="body-xs" sx={{ color: 'text.tertiary', mt: 0.25 }}>
                    Así se verá el encabezado en la tienda
                </Typography>
            </Box>
            <Box
                sx={{
                    maxWidth: 360,
                    mx: 'auto',
                    my: 2,
                    borderRadius: 'xl',
                    overflow: 'hidden',
                    border: '2px solid',
                    borderColor: 'neutral.outlinedBorder',
                    bgcolor: 'background.body',
                    boxShadow: 'md',
                }}
            >
                <HeaderPreview business={business} config={config} />
                <Box sx={{ height: 48, bgcolor: 'background.level1', borderTop: '1px solid', borderColor: 'divider' }} />
            </Box>
            {layout.filterMode === 'floating' ? (
                <Typography level="body-xs" sx={{ px: 1.5, pb: 1.5, color: 'text.tertiary' }}>
                    + Botón flotante de filtros en la esquina inferior
                </Typography>
            ) : null}
        </Box>
    );
}

export default function HeaderStyleEditor({ business, config, onChange }: HeaderStyleEditorProps) {
    const header: IHeaderConfig = { ...DEFAULT_HEADER, ...config.header };
    const [uploading, setUploading] = useState(false);
    const fileRef = useRef<HTMLInputElement>(null);

    const patchHeader = (patch: Partial<IHeaderConfig>) => {
        onChange({ ...config, header: { ...header, ...patch } });
    };

    const setType = (type: HeaderType) => {
        onChange({
            ...config,
            header: {
                ...header,
                type,
                gradientStops: header.gradientStops ?? DEFAULT_HEADER.gradientStops,
            },
        });
    };

    const uploadHeaderImage = async (file: File | undefined) => {
        if (!file) return;
        setUploading(true);
        try {
            const data = await uploadFile(file, business.id, 'header');
            patchHeader({ imageUrl: data.url + '?v=' + Date.now() });
        } catch (e) {
            console.error(e);
        } finally {
            setUploading(false);
        }
    };

    const stops = header.gradientStops ?? DEFAULT_HEADER.gradientStops!;

    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 320px', lg: 'minmax(0, 1fr) 360px' },
                gap: { xs: 2, md: 3 },
                alignItems: 'start',
            }}
        >
            <Stack spacing={2} sx={{ minWidth: 0, order: { xs: 2, md: 1 } }}>
                <HeaderHeightControl config={config} onChange={onChange} />

                <DividerBlock />

                <Typography level="title-sm">Fondo del encabezado</Typography>
            <RadioGroup
                orientation="horizontal"
                value={header.type}
                onChange={(e) => setType(e.target.value as HeaderType)}
                sx={{ gap: 2, flexWrap: 'wrap' }}
            >
                {(Object.keys(HEADER_TYPE_LABELS) as HeaderType[]).map((type) => (
                    <Radio key={type} value={type} label={HEADER_TYPE_LABELS[type]} />
                ))}
            </RadioGroup>

            {header.type === 'gradient' ? (
                <Stack spacing={2}>
                    <FormControl>
                        <FormLabel>Ángulo del degradado ({header.gradientAngle ?? 145}°)</FormLabel>
                        <Slider
                            value={header.gradientAngle ?? 145}
                            min={0}
                            max={360}
                            onChange={(_, v) => patchHeader({ gradientAngle: v as number })}
                        />
                    </FormControl>
                    <FormControl>
                        <FormLabel>Saturación ({header.gradientSaturation ?? 100}%)</FormLabel>
                        <Slider
                            value={header.gradientSaturation ?? 100}
                            min={0}
                            max={200}
                            onChange={(_, v) => patchHeader({ gradientSaturation: v as number })}
                        />
                    </FormControl>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <FormLabel>Colores del degradado</FormLabel>
                        <Button
                            size="sm"
                            variant="soft"
                            startDecorator={<AddRounded />}
                            disabled={stops.length >= 4}
                            onClick={() =>
                                patchHeader({
                                    gradientStops: [
                                        ...stops,
                                        { color: config.primaryColor, position: 100 },
                                    ],
                                })
                            }
                        >
                            Color
                        </Button>
                    </Stack>
                    {stops.map((stop, index) => (
                        <Stack key={index} direction="row" spacing={1} alignItems="center">
                            <Input
                                type="color"
                                value={stop.color}
                                onChange={(e) => {
                                    const next = stops.map((s, i) =>
                                        i === index ? { ...s, color: e.target.value } : s,
                                    );
                                    patchHeader({ gradientStops: next });
                                }}
                                sx={{ width: 48, minWidth: 48 }}
                            />
                            <FormControl sx={{ flex: 1 }}>
                                <FormLabel>Posición %</FormLabel>
                                <Slider
                                    value={stop.position}
                                    min={0}
                                    max={100}
                                    onChange={(_, v) => {
                                        const next = stops.map((s, i) =>
                                            i === index ? { ...s, position: v as number } : s,
                                        );
                                        patchHeader({ gradientStops: next });
                                    }}
                                />
                            </FormControl>
                            {stops.length > 2 ? (
                                <IconButton
                                    size="sm"
                                    color="danger"
                                    variant="soft"
                                    onClick={() =>
                                        patchHeader({
                                            gradientStops: stops.filter((_, i) => i !== index),
                                        })
                                    }
                                >
                                    <DeleteOutline />
                                </IconButton>
                            ) : null}
                        </Stack>
                    ))}
                </Stack>
            ) : null}

            {header.type === 'solid' ? (
                <FormControl orientation="horizontal" sx={{ gap: 2, alignItems: 'center' }}>
                    <Input
                        type="color"
                        value={header.solidColor ?? config.primaryColor}
                        onChange={(e) => patchHeader({ solidColor: e.target.value })}
                        sx={{ width: 56 }}
                    />
                    <Box>
                        <FormLabel>Color sólido del header</FormLabel>
                        <Typography level="body-xs">Un solo color de fondo en toda la barra</Typography>
                    </Box>
                    <Input
                        size="sm"
                        value={header.solidColor ?? config.primaryColor}
                        onChange={(e) => patchHeader({ solidColor: e.target.value })}
                        sx={{ maxWidth: 120 }}
                    />
                </FormControl>
            ) : null}

            {header.type === 'image' ? (
                <Stack spacing={2}>
                    {!header.imageUrl ? (
                        <Box
                            sx={{
                                height: 120,
                                borderRadius: 'md',
                                bgcolor: 'background.level1',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <ImageOutlined sx={{ fontSize: 40, opacity: 0.4 }} />
                        </Box>
                    ) : null}
                    <input
                        ref={fileRef}
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => {
                            uploadHeaderImage(e.target.files?.[0]);
                            e.target.value = '';
                        }}
                    />
                    <Button loading={uploading} onClick={() => fileRef.current?.click()}>
                        {header.imageUrl ? 'Cambiar imagen' : 'Subir imagen de fondo'}
                    </Button>
                    {header.imageUrl ? (
                        <HeaderImageFramer
                            config={config}
                            header={header}
                            onChange={patchHeader}
                        />
                    ) : null}
                    <FormControl>
                        <FormLabel>Posición horizontal ({header.imagePositionX ?? 50}%)</FormLabel>
                        <Slider
                            value={header.imagePositionX ?? 50}
                            min={0}
                            max={100}
                            onChange={(_, v) => patchHeader({ imagePositionX: v as number })}
                        />
                    </FormControl>
                    <FormControl>
                        <FormLabel>Posición vertical ({header.imagePositionY ?? 50}%)</FormLabel>
                        <Slider
                            value={header.imagePositionY ?? 50}
                            min={0}
                            max={100}
                            onChange={(_, v) => patchHeader({ imagePositionY: v as number })}
                        />
                    </FormControl>
                    <FormControl>
                        <FormLabel>
                            Escala ({header.imageScale ?? 100}%) — menor encoge, mayor acerca
                        </FormLabel>
                        <Slider
                            value={header.imageScale ?? 100}
                            min={IMAGE_SCALE_MIN}
                            max={IMAGE_SCALE_MAX}
                            onChange={(_, v) => patchHeader({ imageScale: v as number })}
                        />
                        <Typography level="body-xs" sx={{ mt: 0.5 }}>
                            Por debajo de 100% la imagen se reduce y verás el fondo. Arrastra el recuadro
                            de arriba para reencuadrar con precisión.
                        </Typography>
                    </FormControl>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <FormControl sx={{ flex: 1 }}>
                            <FormLabel>Capa oscura sobre imagen</FormLabel>
                            <Input
                                type="color"
                                value={header.imageOverlay ?? '#000000'}
                                onChange={(e) => patchHeader({ imageOverlay: e.target.value })}
                            />
                        </FormControl>
                        <FormControl sx={{ flex: 2 }}>
                            <FormLabel>Opacidad capa ({header.imageOverlayOpacity ?? 35}%)</FormLabel>
                            <Slider
                                value={header.imageOverlayOpacity ?? 35}
                                min={0}
                                max={80}
                                onChange={(_, v) => patchHeader({ imageOverlayOpacity: v as number })}
                            />
                        </FormControl>
                    </Stack>
                </Stack>
            ) : null}

            <DividerBlock />

            <HeaderLayoutEditor config={config} onChange={onChange} />

            <DividerBlock />

            <Stack spacing={2}>
                <Typography level="title-sm">Texto sobre el header</Typography>
                <FormControl orientation="horizontal" sx={{ gap: 2, alignItems: 'center' }}>
                    <Input
                        type="color"
                        value={config.tertiaryFontColor}
                        onChange={(e) => onChange({ ...config, tertiaryFontColor: e.target.value })}
                        sx={{ width: 56 }}
                    />
                    <FormLabel sx={{ flex: 1 }}>Texto principal</FormLabel>
                </FormControl>
                <FormControl orientation="horizontal" sx={{ gap: 2, alignItems: 'center' }}>
                    <Input
                        type="color"
                        value={config.secondaryFontColor}
                        onChange={(e) => onChange({ ...config, secondaryFontColor: e.target.value })}
                        sx={{ width: 56 }}
                    />
                    <FormLabel sx={{ flex: 1 }}>Texto secundario</FormLabel>
                </FormControl>
            </Stack>
            </Stack>

            <Box
                sx={{
                    position: { md: 'sticky' },
                    top: 16,
                    alignSelf: 'start',
                    width: '100%',
                    order: { xs: 1, md: 2 },
                    maxHeight: { md: 'calc(100dvh - 32px)' },
                    overflowY: { md: 'auto' },
                }}
            >
                <HeaderPreviewPanel business={business} config={config} />
            </Box>
        </Box>
    );
}

function DividerBlock() {
    return <Box sx={{ borderTop: '1px solid', borderColor: 'divider', my: 1 }} />;
}
