import { Box, Divider, Sheet, Typography } from '@mui/joy';
import { stats } from '../constants';
import { landingColors, landingFonts } from '../theme';

export function LandingStats() {
  return (
    <Sheet
      sx={{
        bgcolor: landingColors.white,
        borderBottom: '1px solid',
        borderColor: landingColors.linen,
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2.5, md: 5 },
          py: { xs: 3, md: 4 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
          gap: { xs: 3, sm: 0 },
          alignItems: 'center',
        }}
      >
        {stats.map((item, i) => (
          <Box
            key={item.label}
            sx={{
              textAlign: 'center',
              px: 2,
              ...(i > 0 && {
                borderLeft: { sm: '1px solid' },
                borderColor: { sm: landingColors.linen },
              }),
            }}
          >
            <Typography
              className="landing-serif"
              sx={{
                fontSize: { xs: '2.25rem', md: '2.75rem' },
                color: landingColors.ink,
                lineHeight: 1,
              }}
            >
              {item.value}
            </Typography>
            <Typography
              level="body-sm"
              sx={{ mt: 0.75, color: landingColors.sage, fontFamily: landingFonts.body, fontWeight: 500 }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
      <Divider sx={{ borderColor: landingColors.linen }} />
    </Sheet>
  );
}
