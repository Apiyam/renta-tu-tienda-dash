import Link from 'next/link';
import { Box, Sheet, Typography } from '@mui/joy';
import { BRAND_NAME } from '../constants';
import { landingColors, landingFonts } from '../theme';

export function LandingFooter() {
  return (
    <Sheet
      component="footer"
      sx={{
        py: 4,
        bgcolor: landingColors.ink,
        color: 'rgba(255,255,255,0.72)',
        fontFamily: landingFonts.body,
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2.5, md: 5 },
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Typography level="title-md" className="landing-serif" sx={{ color: '#fff', fontSize: '1.25rem' }}>
          {BRAND_NAME}
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Typography component={Link} href="#beneficios" level="body-sm" sx={{ color: 'inherit', textDecoration: 'none' }}>
            Historias
          </Typography>
          <Typography component={Link} href="#planes" level="body-sm" sx={{ color: 'inherit', textDecoration: 'none' }}>
            Planes
          </Typography>
          <Typography
            component={Link}
            href="/clientes/login"
            level="body-sm"
            sx={{ color: 'inherit', textDecoration: 'none' }}
          >
            Iniciar sesión
          </Typography>
        </Box>
        <Typography level="body-xs" sx={{ color: 'rgba(255,255,255,0.45)' }}>
          © {new Date().getFullYear()} {BRAND_NAME}
        </Typography>
      </Box>
    </Sheet>
  );
}
