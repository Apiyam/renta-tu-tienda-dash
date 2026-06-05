import Link from 'next/link';
import { Box, Button, Sheet, Typography } from '@mui/joy';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { hero, landingPhotos } from '../constants';
import { landingColors, landingFonts } from '../theme';

export function LandingHero() {
  return (
    <Sheet
      id="inicio"
      sx={{
        position: 'relative',
        minHeight: { xs: '92vh', md: 'min(100vh, 920px)' },
        bgcolor: landingColors.ink,
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${landingPhotos.hero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 22%',
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: `
              linear-gradient(105deg, rgba(10,10,11,0.92) 0%, rgba(10,10,11,0.55) 48%, rgba(10,10,11,0.25) 100%),
              linear-gradient(0deg, rgba(10,10,11,0.4) 0%, transparent 40%)
            `,
          },
        }}
      />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 1280,
          mx: 'auto',
          px: { xs: 2.5, md: 5 },
          pt: { xs: 12, md: 14 },
          pb: { xs: 6, md: 10 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '1.05fr 0.95fr' },
          gap: { xs: 4, lg: 6 },
          alignItems: 'end',
          minHeight: { xs: '92vh', md: 'min(100vh, 920px)' },
        }}
      >
        <Box sx={{ pb: { xs: 2, md: 8 } }}>
          <Typography
            level="body-sm"
            sx={{
              color: landingColors.copperLight,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontFamily: landingFonts.body,
            }}
          >
            {hero.eyebrow}
          </Typography>

          <Typography
            component="h1"
            className="landing-serif"
            sx={{
              mt: 2,
              fontSize: { xs: '2.65rem', sm: '3.25rem', md: '4rem' },
              fontWeight: 400,
              lineHeight: 1.05,
              color: landingColors.white,
              maxWidth: 640,
              whiteSpace: 'pre-line',
            }}
          >
            {hero.title}
          </Typography>

          <Typography
            level="body-lg"
            sx={{
              mt: 2.5,
              color: 'rgba(255,255,255,0.78)',
              maxWidth: 480,
              lineHeight: 1.65,
              fontFamily: landingFonts.body,
            }}
          >
            {hero.subtitle}
          </Typography>

          <Box
            sx={{
              mt: 4,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.5,
            }}
          >
            <Button
              component={Link}
              href="/clientes/login"
              size="lg"
              endDecorator={<ArrowForward />}
              sx={{
                bgcolor: landingColors.copper,
                fontWeight: 600,
                px: 3,
                '&:hover': { bgcolor: landingColors.copperDark },
              }}
            >
              {hero.cta}
            </Button>
            <Button
              component="a"
              href="#planes"
              size="lg"
              variant="outlined"
              sx={{
                borderColor: 'rgba(255,255,255,0.35)',
                color: landingColors.white,
                fontWeight: 500,
                '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
              }}
            >
              {hero.ctaSecondary}
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            display: { xs: 'none', lg: 'block' },
            position: 'relative',
            pb: 8,
            justifySelf: 'end',
            width: '100%',
            maxWidth: 380,
          }}
        >
          <Box
            sx={{
              borderRadius: '4px',
              overflow: 'hidden',
              boxShadow: '0 32px 64px rgba(0,0,0,0.45)',
              border: '1px solid rgba(255,255,255,0.12)',
              transform: 'rotate(2deg)',
            }}
          >
            <Box
              component="img"
              src={landingPhotos.heroAccent}
              alt="Taquería o negocio de comida local"
              sx={{ width: '100%', aspectRatio: '4/5', objectFit: 'cover', display: 'block' }}
            />
          </Box>
          <Typography
            level="body-xs"
            sx={{
              position: 'absolute',
              bottom: 24,
              left: -24,
              bgcolor: landingColors.warm,
              color: landingColors.ink,
              px: 2,
              py: 1,
              fontWeight: 600,
              maxWidth: 200,
              lineHeight: 1.4,
            }}
          >
            {hero.accentCaption}
          </Typography>
        </Box>
      </Box>
    </Sheet>
  );
}
