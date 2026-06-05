import { useCallback, useEffect, useRef } from 'react';
import Box from '@mui/joy/Box';
import IconButton from '@mui/joy/IconButton';
import Stack from '@mui/joy/Stack';
import Tooltip from '@mui/joy/Tooltip';
import {
    FormatBold,
    FormatColorText,
    FormatListBulleted,
    FormatListNumbered,
    FormatUnderlined,
} from '@mui/icons-material';

interface SimpleRichTextEditorProps {
    value: string;
    onChange: (html: string) => void;
    placeholder?: string;
    minHeight?: number;
}

const TEXT_COLORS = [
    { label: 'Negro', value: '#171717' },
    { label: 'Gris', value: '#525252' },
    { label: 'Rojo', value: '#dc2626' },
    { label: 'Verde', value: '#16a34a' },
    { label: 'Azul', value: '#2563eb' },
    { label: 'Naranja', value: '#ea580c' },
];

export default function SimpleRichTextEditor({
    value,
    onChange,
    placeholder = 'Escribe aquí...',
    minHeight = 120,
}: SimpleRichTextEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = editorRef.current;
        if (!el) return;
        const current = el.innerHTML;
        const next = value || '';
        if (current !== next) {
            el.innerHTML = next;
        }
    }, [value]);

    const syncValue = useCallback(() => {
        const el = editorRef.current;
        if (!el) return;
        onChange(el.innerHTML);
    }, [onChange]);

    const exec = (command: string, commandValue?: string) => {
        editorRef.current?.focus();
        document.execCommand(command, false, commandValue);
        syncValue();
    };

    return (
        <Box
            sx={{
                border: '1px solid',
                borderColor: 'neutral.outlinedBorder',
                borderRadius: 'sm',
                overflow: 'hidden',
                bgcolor: 'background.surface',
            }}
        >
            <Stack
                direction="row"
                spacing={0.25}
                alignItems="center"
                sx={{
                    px: 0.5,
                    py: 0.5,
                    borderBottom: '1px solid',
                    borderColor: 'neutral.outlinedBorder',
                    bgcolor: 'background.level1',
                    flexWrap: 'wrap',
                }}
            >
                <Tooltip title="Negrita">
                    <IconButton size="sm" variant="plain" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('bold')}>
                        <FormatBold sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Subrayado">
                    <IconButton size="sm" variant="plain" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('underline')}>
                        <FormatUnderlined sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Lista con viñetas">
                    <IconButton
                        size="sm"
                        variant="plain"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => exec('insertUnorderedList')}
                    >
                        <FormatListBulleted sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Lista numerada">
                    <IconButton
                        size="sm"
                        variant="plain"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => exec('insertOrderedList')}
                    >
                        <FormatListNumbered sx={{ fontSize: 18 }} />
                    </IconButton>
                </Tooltip>
                <Stack direction="row" spacing={0.25} alignItems="center" sx={{ ml: 0.5, pl: 0.5, borderLeft: '1px solid', borderColor: 'divider' }}>
                    <FormatColorText sx={{ fontSize: 18, color: 'text.tertiary', ml: 0.25 }} />
                    {TEXT_COLORS.map((c) => (
                        <Tooltip key={c.value} title={c.label}>
                            <IconButton
                                size="sm"
                                variant="plain"
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => exec('foreColor', c.value)}
                                sx={{ minWidth: 22, minHeight: 22, p: 0.25 }}
                            >
                                <Box
                                    sx={{
                                        width: 14,
                                        height: 14,
                                        borderRadius: '50%',
                                        bgcolor: c.value,
                                        border: '1px solid',
                                        borderColor: 'neutral.outlinedBorder',
                                    }}
                                />
                            </IconButton>
                        </Tooltip>
                    ))}
                </Stack>
            </Stack>
            <Box
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={syncValue}
                onBlur={syncValue}
                data-placeholder={placeholder}
                sx={{
                    minHeight,
                    maxHeight: 160,
                    overflowY: 'auto',
                    px: 1.5,
                    py: 1,
                    typography: 'body-sm',
                    outline: 'none',
                    '&:empty:before': {
                        content: 'attr(data-placeholder)',
                        color: 'text.tertiary',
                        pointerEvents: 'none',
                    },
                    '& ul, & ol': { pl: 2.5, my: 0.5 },
                    '& p': { my: 0.25 },
                }}
            />
        </Box>
    );
}
