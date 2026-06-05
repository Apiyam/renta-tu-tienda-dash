import { useState } from 'react';
import Box from '@mui/joy/Box';
import IconButton from '@mui/joy/IconButton';
import Stack from '@mui/joy/Stack';
import { CloseRounded, DragIndicator } from '@mui/icons-material';

interface ProductImageThumbnailsProps {
    images: string[];
    onReorder: (fromIndex: number, toIndex: number) => void;
    onRemove: (index: number) => void;
}

export default function ProductImageThumbnails({
    images,
    onReorder,
    onRemove,
}: ProductImageThumbnailsProps) {
    const [dragIndex, setDragIndex] = useState<number | null>(null);
    const [dropTarget, setDropTarget] = useState<number | null>(null);

    const handleDragStart = (index: number) => {
        setDragIndex(index);
    };

    const handleDragEnd = () => {
        setDragIndex(null);
        setDropTarget(null);
    };

    const handleDrop = (toIndex: number) => {
        if (dragIndex !== null && dragIndex !== toIndex) {
            onReorder(dragIndex, toIndex);
        }
        handleDragEnd();
    };

    if (images.length === 0) return null;

    return (
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', mb: 1 }}>
            {images.map((img, index) => (
                <Box
                    key={`${img}-${index}`}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragEnd={handleDragEnd}
                    onDragOver={(e) => {
                        e.preventDefault();
                        if (dragIndex !== null && dragIndex !== index) {
                            setDropTarget(index);
                        }
                    }}
                    onDragLeave={() => setDropTarget((prev) => (prev === index ? null : prev))}
                    onDrop={(e) => {
                        e.preventDefault();
                        handleDrop(index);
                    }}
                    sx={{
                        position: 'relative',
                        width: 88,
                        height: 88,
                        borderRadius: 'md',
                        overflow: 'hidden',
                        border: '2px solid',
                        borderColor:
                            dropTarget === index
                                ? 'primary.500'
                                : index === 0
                                  ? 'primary.outlinedBorder'
                                  : 'neutral.outlinedBorder',
                        opacity: dragIndex === index ? 0.5 : 1,
                        cursor: 'grab',
                        transition: 'border-color 0.15s, opacity 0.15s',
                        '&:active': { cursor: 'grabbing' },
                    }}
                >
                    <img
                        src={img}
                        alt={`Imagen ${index + 1}`}
                        draggable={false}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
                    />
                    <Box
                        sx={{
                            position: 'absolute',
                            top: 2,
                            left: 2,
                            bgcolor: 'rgba(0,0,0,0.45)',
                            borderRadius: 'xs',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            p: 0.25,
                        }}
                    >
                        <DragIndicator sx={{ fontSize: 14 }} />
                    </Box>
                    {index === 0 ? (
                        <Box
                            sx={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                bgcolor: 'primary.softBg',
                                typography: 'body-xs',
                                textAlign: 'center',
                                py: 0.25,
                            }}
                        >
                            Portada
                        </Box>
                    ) : null}
                    <IconButton
                        size="sm"
                        color="danger"
                        variant="solid"
                        onClick={() => onRemove(index)}
                        sx={{
                            position: 'absolute',
                            top: 2,
                            right: 2,
                            minWidth: 24,
                            minHeight: 24,
                        }}
                    >
                        <CloseRounded sx={{ fontSize: 16 }} />
                    </IconButton>
                </Box>
            ))}
        </Stack>
    );
}
