import { useState } from 'react';
import { Box, IconButton, Sheet, Stack, Typography } from '@mui/joy';
import { DragIndicator } from '@mui/icons-material';
import { reorderList } from 'utils/catalogOrder';

export interface PriorityItem {
    id: string | number;
    name: string;
    sort_order?: number | null;
}

interface CategoryPriorityListProps {
    items: PriorityItem[];
    onReorder: (nextItems: PriorityItem[]) => void;
    emptyLabel?: string;
}

export default function CategoryPriorityList({
    items,
    onReorder,
    emptyLabel = 'Sin elementos para ordenar.',
}: CategoryPriorityListProps) {
    const [dragIndex, setDragIndex] = useState<number | null>(null);
    const [dropTarget, setDropTarget] = useState<number | null>(null);

    if (items.length === 0) {
        return (
            <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
                {emptyLabel}
            </Typography>
        );
    }

    const finishDrop = (toIndex: number) => {
        if (dragIndex !== null && dragIndex !== toIndex) {
            onReorder(reorderList(items, dragIndex, toIndex));
        }
        setDragIndex(null);
        setDropTarget(null);
    };

    return (
        <Stack spacing={1}>
            {items.map((item, index) => (
                <Sheet
                    key={item.id}
                    variant="outlined"
                    draggable
                    onDragStart={() => setDragIndex(index)}
                    onDragEnd={() => {
                        setDragIndex(null);
                        setDropTarget(null);
                    }}
                    onDragOver={(event) => {
                        event.preventDefault();
                        if (dragIndex !== null && dragIndex !== index) {
                            setDropTarget(index);
                        }
                    }}
                    onDragLeave={() => setDropTarget((prev) => (prev === index ? null : prev))}
                    onDrop={(event) => {
                        event.preventDefault();
                        finishDrop(index);
                    }}
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 1.5,
                        py: 1,
                        borderRadius: 'md',
                        cursor: 'grab',
                        opacity: dragIndex === index ? 0.55 : 1,
                        borderColor: dropTarget === index ? 'primary.500' : 'neutral.outlinedBorder',
                        bgcolor: dropTarget === index ? 'primary.softBg' : 'background.surface',
                        transition: 'border-color 0.15s, opacity 0.15s, background-color 0.15s',
                        '&:active': { cursor: 'grabbing' },
                    }}
                >
                    <IconButton size="sm" variant="plain" color="neutral" tabIndex={-1} sx={{ cursor: 'inherit' }}>
                        <DragIndicator />
                    </IconButton>
                    <Box sx={{ minWidth: 28, textAlign: 'center' }}>
                        <Typography level="body-xs" sx={{ color: 'text.tertiary', fontWeight: 700 }}>
                            {index + 1}
                        </Typography>
                    </Box>
                    <Typography level="body-sm" sx={{ flex: 1 }}>
                        {item.name}
                    </Typography>
                </Sheet>
            ))}
        </Stack>
    );
}
