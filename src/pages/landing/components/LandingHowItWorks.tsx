import { Box, Sheet, Typography } from '@mui/joy';
import { howItWorksSection, steps } from '../constants';
import { landingColors, landingFonts } from '../theme';

export function LandingHowItWorks() {
  return (
    <Sheet id="como-funciona" sx={{ py: { xs: 8, md: 12 }, bgcolor: landingColors.charcoal, color: landingColors.white }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 5 } }}>
        <Box sx={{ maxWidth: 560, mb: { xs: 5, md: 7 } }}>
          <Typography
            level="body-sm"
            sx={{
              color: landingColors.copperLight,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {howItWorksSection.eyebrow}
          </Typography>
          <Typography
            component="h2"
            className="landing-serif"
            sx={{
              mt: 1.5,
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 400,
              lineHeight: 1.15,
              whiteSpace: 'pre-line',
            }}
          >
            {howItWorksSection.title}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 4, md: 3 },
          }}
        >
          {steps.map((item) => (
            <Box key={item.step}>
              <Box
                sx={{
                  borderRadius: '2px',
                  overflow: 'hidden',
                  aspectRatio: '4/3',
                  mb: 2.5,
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <Box
                  component="img"
                  src={item.photo}
                  alt=""
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </Box>
              <Typography
                className="landing-serif"
                sx={{
                  fontSize: '2.5rem',
                  lineHeight: 1,
                  color: landingColors.copperLight,
                  opacity: 0.85,
                }}
              >
                {item.step}
              </Typography>
              <Typography level="title-lg" sx={{ mt: 1.5, fontWeight: 600, fontFamily: landingFonts.body }}>
                {item.title}
              </Typography>
              <Typography level="body-md" sx={{ mt: 1, color: 'rgba(255,255,255,0.72)', lineHeight: 1.65 }}>
                {item.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Sheet>
  );
}
