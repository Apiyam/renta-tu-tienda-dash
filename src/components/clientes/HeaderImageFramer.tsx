import { useCallback, useRef, useState } from 'react';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import ButtonGroup from '@mui/joy/ButtonGroup';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import ZoomInOutlined from '@mui/icons-material/ZoomInOutlined';
import ZoomOutOutlined from '@mui/icons-material/ZoomOutOutlined';
import CenterFocusStrongOutlined from '@mui/icons-material/CenterFocusStrongOutlined';
import type { IConfig, IHeaderConfig } from 'types/types';
import {
    IMAGE_SCALE_MAX,
    IMAGE_SCALE_MIN,
    buildHeaderPreviewStyle,
} from 'utils/headerConfig';

interface HeaderImageFramerProps {
    config: IConfig;
    header: IHeaderConfig;
    onChange: (patch: Partial<IHeaderConfig>) => void;
}

function clamp(n: number, min: number, max: number) {
    return Math.min(max, Math.max(min, n));
}

export function HeaderImageFramer({ config, header, onChange }: HeaderImageFramerProps) {
    const frameRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number } | null>(null);
    const [dragging, setDragging] = useState(false);

    const posX = header.imagePositionX ?? 50;
    const posY = header.imagePositionY ?? 50;
    const scale = header.imageScale ?? 100;

    const previewStyle = buildHeaderPreviewStyle({
        ...config,
        header: { ...header, type: 'image' },
    });

    const nudgeScale = (delta: number) => {
        onChange({ imageScale: clamp(scale + delta, IMAGE_SCALE_MIN, IMAGE_SCALE_MAX) });
    };

    const resetFrame = () => {
        onChange({
            imagePositionX: 50,
            imagePositionY: 50,
            imageScale: 100,
        });
    };

    const onPointerDown = (e: React.PointerEvent) => {
        if (!header.imageUrl) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        dragRef.current = { startX: e.clientX, startY: e.clientY, posX, posY };
        setDragging(true);
    };

    const onPointerMove = (e: React.PointerEvent) => {
        if (!dragRef.current || !frameRef.current) return;
        const rect = frameRef.current.getBoundingClientRect();
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        const sensitivity = 0.35;
        const nextX = clamp(
            dragRef.current.posX - (dx / rect.width) * 100 * sensitivity,
            0,
            100,
        );
        const nextY = clamp(
            dragRef.current.posY - (dy / rect.height) * 100 * sensitivity,
            0,
            100,
        );
        onChange({ imagePositionX: Math.round(nextX), imagePositionY: Math.round(nextY) });
    };

    const onPointerUp = (e: React.PointerEvent) => {
        dragRef.current = null;
        setDragging(false);
        e.currentTarget.releasePointerCapture(e.pointerId);
    };

    const onWheel = useCallback(
        (e: React.WheelEvent) => {
            if (!header.imageUrl) return;
            e.preventDefault();
            const step = e.deltaY < 0 ? 8 : -8;
            onChange({ imageScale: clamp(scale + step, IMAGE_SCALE_MIN, IMAGE_SCALE_MAX) });
        },
        [header.imageUrl, onChange, scale],
    );

    if (!header.imageUrl) return null;

    return (
        <Stack spacing={1}>
            <Typography level="body-sm" fontWeight="lg">
                Reencuadre manual
            </Typography>
            <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                Arrastra para mover · Rueda del mouse o botones para alejar/acercar ({IMAGE_SCALE_MIN}%–
                {IMAGE_SCALE_MAX}%)
            </Typography>

            <Box
                ref={frameRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerLeave={onPointerUp}
                onWheel={onWheel}
                sx={{
                    height: 180,
                    borderRadius: 'md',
                    overflow: 'hidden',
                    border: '2px solid',
                    borderColor: dragging ? 'primary.500' : 'divider',
                    cursor: dragging ? 'grabbing' : 'grab',
                    touchAction: 'none',
                    position: 'relative',
                    ...previewStyle,
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                        border: '1px dashed',
                        borderColor: 'rgba(255,255,255,0.35)',
                        m: 2,
                        borderRadius: 'sm',
                    }}
                />
                <Typography
                    level="body-xs"
                    sx={{
                        position: 'absolute',
                        bottom: 8,
                        left: 8,
                        px: 1,
                        py: 0.25,
                        borderRadius: 'sm',
                        bgcolor: 'rgba(0,0,0,0.55)',
                        color: '#fff',
                    }}
                >
                    {posX}% · {posY}% · {scale}%
                </Typography>
            </Box>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                <ButtonGroup size="sm" variant="soft">
                    <Button startDecorator={<ZoomOutOutlined />} onClick={() => nudgeScale(-10)}>
                        Alejar
                    </Button>
                    <Button startDecorator={<ZoomInOutlined />} onClick={() => nudgeScale(10)}>
                        Acercar
                    </Button>
                </ButtonGroup>
                <Button size="sm" variant="outlined" startDecorator={<CenterFocusStrongOutlined />} onClick={resetFrame}>
                    Centrar
                </Button>
                <Button size="sm" variant="plain" onClick={() => onChange({ imageScale: 70 })}>
                    Encoger (70%)
                </Button>
                <Button size="sm" variant="plain" onClick={() => onChange({ imageScale: 100 })}>
                    Normal
                </Button>
            </Stack>
        </Stack>
    );
}
