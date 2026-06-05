import Box from '@mui/joy/Box';
import Checkbox from '@mui/joy/Checkbox';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Slider from '@mui/joy/Slider';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import type { IConfig, IHeaderConfig } from 'types/types';
import { DEFAULT_HEADER, HEADER_HEIGHT_MAX, HEADER_HEIGHT_MIN } from 'utils/headerConfig';

interface HeaderHeightControlProps {
    config: IConfig;
    onChange: (config: IConfig) => void;
}

export default function HeaderHeightControl({ config, onChange }: HeaderHeightControlProps) {
    const header: IHeaderConfig = { ...DEFAULT_HEADER, ...config.header };
    const autoHeight = !header.layoutHeight || header.layoutHeight <= 0;
    const heightPx = autoHeight ? 120 : header.layoutHeight!;

    const patchHeader = (patch: Partial<IHeaderConfig>) => {
        onChange({ ...config, header: { ...header, ...patch } });
    };

    return (
        <FormControl>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                <FormLabel sx={{ mb: 0 }}>Altura del header</FormLabel>
                <Typography level="body-sm" sx={{ fontWeight: 600 }}>
                    {autoHeight ? 'Automática' : `${header.layoutHeight}px`}
                </Typography>
            </Stack>
            <Checkbox
                size="sm"
                checked={autoHeight}
                onChange={(e) =>
                    patchHeader({ layoutHeight: e.target.checked ? 0 : HEADER_HEIGHT_MIN })
                }
                label="Ajustar altura al contenido (automática)"
                sx={{ mb: autoHeight ? 0 : 1.5 }}
            />
            {!autoHeight ? (
                <Stack spacing={1.5}>
                    <Slider
                        value={heightPx}
                        min={HEADER_HEIGHT_MIN}
                        max={HEADER_HEIGHT_MAX}
                        step={4}
                        marks={[
                            { value: HEADER_HEIGHT_MIN, label: `${HEADER_HEIGHT_MIN}` },
                            { value: 160, label: '160' },
                            { value: HEADER_HEIGHT_MAX, label: `${HEADER_HEIGHT_MAX}` },
                        ]}
                        onChange={(_, v) => patchHeader({ layoutHeight: v as number })}
                    />
                    <Input
                        type="number"
                        size="sm"
                        slotProps={{ input: { min: HEADER_HEIGHT_MIN, max: HEADER_HEIGHT_MAX, step: 4 } }}
                        value={heightPx}
                        onChange={(e) => {
                            const n = parseInt(e.target.value, 10);
                            if (!Number.isNaN(n)) {
                                patchHeader({
                                    layoutHeight: Math.min(
                                        HEADER_HEIGHT_MAX,
                                        Math.max(HEADER_HEIGHT_MIN, n),
                                    ),
                                });
                            }
                        }}
                        endDecorator="px"
                        sx={{ maxWidth: 120 }}
                    />
                </Stack>
            ) : null}
            <Typography level="body-xs" sx={{ mt: 0.75, color: 'text.tertiary' }}>
                La altura fija aplica al bloque de fondo del encabezado (logo y título). La búsqueda
                debajo queda fuera de esa medida.
            </Typography>
        </FormControl>
    );
}
