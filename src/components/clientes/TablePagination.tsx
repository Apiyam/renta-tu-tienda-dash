import { Box, Button, Option, Select, Stack, Typography } from '@mui/joy';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS, getTotalPages } from 'utils/tablePagination';

interface TablePaginationProps {
    page: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (size: number) => void;
    itemLabel?: string;
}

export default function TablePagination({
    page,
    pageSize,
    totalItems,
    onPageChange,
    onPageSizeChange,
    itemLabel = 'registros',
}: TablePaginationProps) {
    const totalPages = getTotalPages(totalItems, pageSize);
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1;
    const end = Math.min(safePage * pageSize, totalItems);

    if (totalItems === 0) return null;

    return (
        <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            alignItems={{ xs: 'stretch', sm: 'center' }}
            justifyContent="space-between"
            sx={{ pt: 1.5 }}
        >
            <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
                {start}–{end} de {totalItems} {itemLabel}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="flex-end">
                {onPageSizeChange ? (
                    <Select
                        size="sm"
                        value={pageSize}
                        onChange={(_, v) => {
                            if (v != null) onPageSizeChange(Number(v));
                        }}
                        sx={{ minWidth: 88 }}
                    >
                        {PAGE_SIZE_OPTIONS.map((n) => (
                            <Option key={n} value={n}>
                                {n} / pág.
                            </Option>
                        ))}
                    </Select>
                ) : null}
                <Button
                    size="sm"
                    variant="outlined"
                    color="neutral"
                    disabled={safePage <= 1}
                    startDecorator={<ChevronLeft />}
                    onClick={() => onPageChange(safePage - 1)}
                >
                    Anterior
                </Button>
                <Box sx={{ px: 1, minWidth: 72, textAlign: 'center' }}>
                    <Typography level="body-sm">
                        {safePage} / {totalPages}
                    </Typography>
                </Box>
                <Button
                    size="sm"
                    variant="outlined"
                    color="neutral"
                    disabled={safePage >= totalPages}
                    endDecorator={<ChevronRight />}
                    onClick={() => onPageChange(safePage + 1)}
                >
                    Siguiente
                </Button>
            </Stack>
        </Stack>
    );
}

export { DEFAULT_PAGE_SIZE };
