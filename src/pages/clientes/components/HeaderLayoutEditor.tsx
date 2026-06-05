import Checkbox from '@mui/joy/Checkbox';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Radio from '@mui/joy/Radio';
import RadioGroup from '@mui/joy/RadioGroup';
import Slider from '@mui/joy/Slider';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import type { HeaderFilterMode, HeaderSearchMode, IConfig, IHeaderConfig, LogoAlign } from 'types/types';
import {
    DEFAULT_HEADER,
    FILTER_MODE_LABELS,
    LOGO_ALIGN_LABELS,
    LOGO_SIZE_MAX,
    LOGO_SIZE_MIN,
    SEARCH_MODE_LABELS,
} from 'utils/headerConfig';

interface HeaderLayoutEditorProps {
    config: IConfig;
    onChange: (config: IConfig) => void;
}

export default function HeaderLayoutEditor({ config, onChange }: HeaderLayoutEditorProps) {
    const header: IHeaderConfig = { ...DEFAULT_HEADER, ...config.header };

    const patchHeader = (patch: Partial<IHeaderConfig>) => {
        onChange({ ...config, header: { ...header, ...patch } });
    };

    return (
        <Stack spacing={2}>
            <Typography level="title-sm">Disposición del encabezado</Typography>
            <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                Define búsqueda, filtros y cómo se muestra tu logo en la tienda.
            </Typography>

            <FormControl>
                <FormLabel>Búsqueda de productos</FormLabel>
                <RadioGroup
                    value={header.searchMode ?? 'inline'}
                    onChange={(e) => patchHeader({ searchMode: e.target.value as HeaderSearchMode })}
                >
                    {(Object.keys(SEARCH_MODE_LABELS) as HeaderSearchMode[]).map((mode) => (
                        <Radio key={mode} value={mode} label={SEARCH_MODE_LABELS[mode]} />
                    ))}
                </RadioGroup>
            </FormControl>

            <FormControl>
                <FormLabel>Filtros y orden</FormLabel>
                <RadioGroup
                    value={header.filterMode ?? 'bar'}
                    onChange={(e) => patchHeader({ filterMode: e.target.value as HeaderFilterMode })}
                >
                    {(Object.keys(FILTER_MODE_LABELS) as HeaderFilterMode[]).map((mode) => (
                        <Radio key={mode} value={mode} label={FILTER_MODE_LABELS[mode]} />
                    ))}
                </RadioGroup>
            </FormControl>

            <FormControl>
                <FormLabel>Posición del logo</FormLabel>
                <RadioGroup
                    orientation="horizontal"
                    value={header.logoAlign ?? 'left'}
                    onChange={(e) => patchHeader({ logoAlign: e.target.value as LogoAlign })}
                    sx={{ gap: 2, flexWrap: 'wrap' }}
                >
                    {(Object.keys(LOGO_ALIGN_LABELS) as LogoAlign[]).map((align) => (
                        <Radio key={align} value={align} label={LOGO_ALIGN_LABELS[align]} />
                    ))}
                </RadioGroup>
            </FormControl>

            <FormControl>
                <FormLabel>Tamaño del logo ({header.logoSize ?? 56}px)</FormLabel>
                <Slider
                    value={header.logoSize ?? 56}
                    min={LOGO_SIZE_MIN}
                    max={LOGO_SIZE_MAX}
                    step={4}
                    onChange={(_, v) => patchHeader({ logoSize: v as number })}
                />
            </FormControl>

            <Stack direction="row" spacing={2} flexWrap="wrap">
                <Checkbox
                    checked={header.showTitle !== false}
                    onChange={(e) => patchHeader({ showTitle: e.target.checked })}
                    label="Mostrar nombre de la tienda"
                />
                <Checkbox
                    checked={header.showTagline !== false}
                    onChange={(e) => patchHeader({ showTagline: e.target.checked })}
                    label="Mostrar eslogan"
                />
            </Stack>

            <Checkbox
                checked={config.showWhatsAppNav === true}
                onChange={(e) =>
                    onChange({ ...config, showWhatsAppNav: e.target.checked })
                }
                label="Mostrar WhatsApp en el menú inferior"
            />
            <Typography level="body-xs" sx={{ color: 'text.tertiary', mt: -1 }}>
                Requiere tener número de WhatsApp en tu perfil del negocio. Por defecto está oculto.
            </Typography>
        </Stack>
    );
}
