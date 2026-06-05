import Link from 'next/link';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { Box, Button, Sheet, Typography } from '@mui/joy';
import { BRAND_NAME, ctaSection, landingPhotos } from '../constants';
import { landingColors, landingFonts } from '../theme';

export function LandingCta() {
  return (
    <Sheet
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 10, md: 14 },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${landingPhotos.cta})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          '&::after': {
            content: '""',
            position: 'absolute',
            inset: 0,
            bgcolor: 'rgba(10,10,11,0.78)',
          },
        }}
      />
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          maxWidth: 640,
          mx: 'auto',
          px: { xs: 2.5, md: 4 },
          textAlign: 'center',
          color: landingColors.white,
        }}
      >
        <Typography
          component="h2"
          className="landing-serif"
          sx={{
            fontSize: { xs: '2rem', md: '2.75rem' },
            fontWeight: 400,
            lineHeight: 1.15,
            whiteSpace: 'pre-line',
          }}
        >
          {ctaSection.title}
        </Typography>
        <Typography
          level="body-lg"
          sx={{
            mt: 2,
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.65,
            fontFamily: landingFonts.body,
            whiteSpace: 'pre-line',
          }}
        >
          {ctaSection.subtitle.replace('{brand}', BRAND_NAME)}
        </Typography>
        <Button
          component={Link}
          href="/clientes/login"
          size="lg"
          endDecorator={<ArrowForward />}
          sx={{
            mt: 4,
            bgcolor: landingColors.copper,
            fontWeight: 600,
            px: 4,
            '&:hover': { bgcolor: landingColors.copperDark },
          }}
        >
          {ctaSection.button}
        </Button>
      </Box>
    </Sheet>
  );
}
