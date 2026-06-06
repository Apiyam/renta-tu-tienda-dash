import * as React from 'react';
import GlobalStyles from '@mui/joy/GlobalStyles';
import CssBaseline from '@mui/joy/CssBaseline';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Stack from '@mui/joy/Stack';
import { SignIn } from '@clerk/nextjs';
import { useUser } from '@clerk/nextjs';
import RedirectionInDashboard from 'components/clientes/RedirectionToLogin';

const LOGIN_COVER = '/login-cover.webp';

export default function LoginPage() {
  const { user } = useUser();

  if (user) {
    return <RedirectionInDashboard />;
  }

  return (
    <div>
      <CssBaseline />
      <GlobalStyles
        styles={{
          ':root': {
            '--Form-maxWidth': '800px',
            '--Transition-duration': '0.4s',
          },
        }}
      />
      <Box
        sx={(theme) => ({
          width: { xs: '100%', md: '50vw' },
          transition: 'width var(--Transition-duration)',
          transitionDelay: 'calc(var(--Transition-duration) + 0.1s)',
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          justifyContent: 'flex-end',
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(255 255 255 / 0.2)',
          [theme.getColorSchemeSelector('dark')]: {
            backgroundColor: 'rgba(19 19 24 / 0.4)',
          },
        })}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100dvh',
            width: '100%',
            px: 2,
          }}
        >
          <Box component="header">
            <Box sx={{ gap: 2, display: 'flex', alignItems: 'center', py: 2 }}>
              <img src="/logo.png" alt="Renta tu tienda" width={40} height={40} />
              <Typography level="title-lg">Renta tu tienda</Typography>
            </Box>
          </Box>
          <Box
            component="main"
            sx={{
              my: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              width: 400,
              maxWidth: '100%',
              mx: 'auto',
              borderRadius: 'sm',
              '& form': {
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              },
              [`& .MuiFormLabel-asterisk`]: {
                visibility: 'hidden',
              },
            }}
          >
            <Stack sx={{ gap: 1 }}>
              <Typography level="h3" sx={{ fontWeight: 600 }}>
                Administra tu tiendita
              </Typography>
              <Typography level="body-sm" sx={{ color: 'text.secondary', mb: 1 }}>
                Inicia sesión para gestionar productos, pedidos y tu catálogo en línea.
              </Typography>
              <SignIn routing="hash" forceRedirectUrl="/mi-negocio" />
            </Stack>
          </Box>
          <Box component="footer">
            <Typography level="body-xs" sx={{ textAlign: 'center' }}>
              © Renta tu tienda · Un producto de Apiyam {new Date().getFullYear()}
            </Typography>
            <br />
          </Box>
        </Box>
      </Box>
      <Box
        sx={(theme) => ({
          height: '100%',
          position: 'fixed',
          right: 0,
          top: 0,
          bottom: 0,
          left: { xs: 0, md: '50vw' },
          transition:
            'background-image var(--Transition-duration), left var(--Transition-duration) !important',
          transitionDelay: 'calc(var(--Transition-duration) + 0.1s)',
          backgroundColor: '#0a0a0b',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundImage: `linear-gradient(105deg, rgba(10,10,11,0.82) 0%, rgba(10,10,11,0.45) 100%), url(${LOGIN_COVER})`,
          [theme.getColorSchemeSelector('dark')]: {
            backgroundImage: `linear-gradient(105deg, rgba(10,10,11,0.88) 0%, rgba(10,10,11,0.55) 100%), url(${LOGIN_COVER})`,
          },
        })}
      />
    </div>
  );
}
