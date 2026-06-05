import Link from 'next/link';
import { Box, Button, IconButton, Sheet, Typography } from '@mui/joy';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';
import { BRAND_NAME } from '../constants';
import { landingColors, landingFonts } from '../theme';

const navLinks = [
  { label: 'Historias', href: '#beneficios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Planes', href: '#planes' },
  { label: 'Preguntas', href: '#faq' },
];

export function LandingNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        bgcolor: 'rgba(10,10,11,0.72)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <Box
        sx={{
          maxWidth: 1280,
          mx: 'auto',
          px: { xs: 2, md: 4 },
          py: 1.25,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Box
            component="img"
            src="/logo.PNG"
            alt={BRAND_NAME}
            sx={{
              width: 40,
              height: 40,
              borderRadius: 'sm',
              objectFit: 'contain',
              bgcolor: '#fff',
              p: 0.25,
            }}
          />
          <Typography
            level="title-md"
            sx={{
              color: '#fff',
              fontWeight: 600,
              display: { xs: 'none', sm: 'block' },
              fontFamily: landingFonts.body,
            }}
          >
            {BRAND_NAME}
          </Typography>
        </Link>

        <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 3.5 }}>
          {navLinks.map((link) => (
            <Typography
              key={link.href}
              component="a"
              href={link.href}
              level="body-sm"
              sx={{
                color: 'rgba(255,255,255,0.82)',
                textDecoration: 'none',
                fontWeight: 500,
                fontFamily: landingFonts.body,
                '&:hover': { color: landingColors.copperLight },
              }}
            >
              {link.label}
            </Typography>
          ))}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            component={Link}
            href="/clientes/login"
            variant="solid"
            size="sm"
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              bgcolor: landingColors.copper,
              fontWeight: 600,
              '&:hover': { bgcolor: landingColors.copperDark },
            }}
          >
            Iniciar sesión
          </Button>
          <IconButton
            variant="plain"
            sx={{ display: { md: 'none' }, color: '#fff' }}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(!open)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Box>
      </Box>

      {open ? (
        <Sheet sx={{ display: { md: 'none' }, bgcolor: landingColors.charcoal, px: 2, pb: 2 }}>
          {navLinks.map((link) => (
            <Typography
              key={link.href}
              component="a"
              href={link.href}
              level="body-md"
              onClick={() => setOpen(false)}
              sx={{ display: 'block', py: 1.25, color: '#fff', textDecoration: 'none' }}
            >
              {link.label}
            </Typography>
          ))}
          <Button
            component={Link}
            href="/clientes/login"
            fullWidth
            sx={{ mt: 1, bgcolor: landingColors.copper }}
          >
            Iniciar sesión
          </Button>
        </Sheet>
      ) : null}
    </Sheet>
  );
}
