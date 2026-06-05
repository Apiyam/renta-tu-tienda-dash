import { useEffect, useMemo, useState } from 'react';
import {
    Accordion,
    AccordionDetails,
    AccordionGroup,
    AccordionSummary,
    Box,
    Button,
    Chip,
    Divider,
    IconButton,
    Modal,
    ModalDialog,
    Stack,
    Typography,
} from '@mui/joy';
import Close from '@mui/icons-material/Close';
import EmailOutlined from '@mui/icons-material/EmailOutlined';
import HelpOutline from '@mui/icons-material/HelpOutline';
import WhatsApp from '@mui/icons-material/WhatsApp';
import { useBusiness } from 'hooks/useBusiness';
import { query } from 'pages/api/supabase';
import {
    SUPPORT_EMAIL,
    SUPPORT_WHATSAPP,
    RUBRO_LABELS,
    buildHelpDocumentation,
    inferBusinessRubro,
    type BusinessRubro,
} from 'utils/businessHelpDocs';

const STOREFRONT_BASE =
    process.env.NEXT_PUBLIC_STOREFRONT_URL || 'http://localhost:5173';

interface HelpCenterModalProps {
    open: boolean;
    onClose: () => void;
}

export default function HelpCenterModal({ open, onClose }: HelpCenterModalProps) {
    const { business } = useBusiness();
    const [rubro, setRubro] = useState<BusinessRubro>('general');
    const [loadingContext, setLoadingContext] = useState(false);

    useEffect(() => {
        if (!open || !business?.id) return;
        let cancelled = false;
        (async () => {
            setLoadingContext(true);
            try {
                const [services, categories] = await Promise.all([
                    query('service', 'business_id', business.id),
                    query('category', 'business_id', business.id),
                ]);
                if (!cancelled) {
                    setRubro(
                        inferBusinessRubro(
                            (services as { type?: string; title?: string }[]) || [],
                            (categories as { name: string }[]) || [],
                        ),
                    );
                }
            } catch (e) {
                console.error(e);
            } finally {
                if (!cancelled) setLoadingContext(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [open, business?.id]);

    const storefrontUrl = business?.slug
        ? `${STOREFRONT_BASE}/${business.slug}/tiendita/catalogo`
        : null;

    const sections = useMemo(
        () => buildHelpDocumentation(business?.name || 'Tu negocio', rubro, storefrontUrl),
        [business?.name, rubro, storefrontUrl],
    );

    const supportWhatsAppUrl = `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(
        `Hola, necesito ayuda con mi tiendita Apiyam (${business?.name || 'mi negocio'}).`,
    )}`;
    const supportMailUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
        `Soporte Apiyam - ${business?.name || 'Mi negocio'}`,
    )}`;

    return (
        <Modal open={open} onClose={onClose} sx={{ zIndex: 999999 }}>
            <ModalDialog
                layout="center"
                sx={{
                    width: { xs: '94%', sm: 560 },
                    maxWidth: '100%',
                    maxHeight: '90vh',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    p: 0,
                }}
            >
                <Stack
                    direction="row"
                    alignItems="flex-start"
                    justifyContent="space-between"
                    sx={{ px: 2, pt: 2, pb: 1 }}
                >
                    <Box>
                        <Typography level="title-lg" startDecorator={<HelpOutline />}>
                            Centro de ayuda
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: 'wrap' }}>
                            {loadingContext ? (
                                <Chip size="sm" variant="soft">
                                    Analizando tu catálogo…
                                </Chip>
                            ) : (
                                <Chip size="sm" color="primary" variant="soft">
                                    {RUBRO_LABELS[rubro]}
                                </Chip>
                            )}
                            {business?.name ? (
                                <Chip size="sm" variant="outlined">
                                    {business.name}
                                </Chip>
                            ) : null}
                        </Stack>
                    </Box>
                    <IconButton variant="plain" size="sm" onClick={onClose} aria-label="Cerrar">
                        <Close />
                    </IconButton>
                </Stack>

                <Divider />

                <Box sx={{ overflow: 'auto', flex: 1, px: 2, py: 1.5 }}>
                    {sections.map((section) => (
                        <Box key={section.title} sx={{ mb: 2 }}>
                            <Typography level="title-sm" sx={{ mb: 1 }}>
                                {section.title}
                            </Typography>
                            <AccordionGroup
                                sx={{
                                    borderRadius: 'md',
                                    '& .MuiAccordion-root': {
                                        bgcolor: 'background.level1',
                                    },
                                }}
                            >
                                {section.items.map((item) => (
                                    <Accordion key={item.id}>
                                        <AccordionSummary>{item.question}</AccordionSummary>
                                        <AccordionDetails>
                                            <Typography level="body-sm" sx={{ whiteSpace: 'pre-wrap' }}>
                                                {item.answer}
                                            </Typography>
                                        </AccordionDetails>
                                    </Accordion>
                                ))}
                            </AccordionGroup>
                        </Box>
                    ))}
                </Box>

                <Divider />

                <Box sx={{ px: 2, py: 2, bgcolor: 'background.level1' }}>
                    <Typography level="title-sm" sx={{ mb: 0.5 }}>
                        Soporte Apiyam
                    </Typography>
                    <Typography level="body-xs" sx={{ mb: 1.5, color: 'text.tertiary' }}>
                        ¿Dudas, fallas o una solicitud especial? Escríbenos y te ayudamos.
                    </Typography>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
                        <Button
                            size="sm"
                            color="success"
                            startDecorator={<WhatsApp />}
                            component="a"
                            href={supportWhatsAppUrl}
                            target="_blank"
                            rel="noreferrer"
                            sx={{ flex: 1 }}
                        >
                            WhatsApp {SUPPORT_WHATSAPP.replace(/^52/, '')}
                        </Button>
                        <Button
                            size="sm"
                            variant="soft"
                            startDecorator={<EmailOutlined />}
                            component="a"
                            href={supportMailUrl}
                            sx={{ flex: 1 }}
                        >
                            {SUPPORT_EMAIL}
                        </Button>
                    </Stack>
                </Box>
            </ModalDialog>
        </Modal>
    );
}
