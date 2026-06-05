import { Accordion, AccordionDetails, AccordionGroup, AccordionSummary, Box, Sheet, Typography } from '@mui/joy';
import { faqs } from '../constants';
import { landingColors, landingFonts } from '../theme';

export function LandingFaq() {
  return (
    <Sheet id="faq" sx={{ py: { xs: 8, md: 10 }, bgcolor: landingColors.white }}>
      <Box sx={{ maxWidth: 680, mx: 'auto', px: { xs: 2.5, md: 4 } }}>
        <Typography
          component="h2"
          className="landing-serif"
          sx={{
            fontWeight: 400,
            fontSize: { xs: '2rem', md: '2.25rem' },
            textAlign: 'center',
            color: landingColors.ink,
          }}
        >
          Preguntas frecuentes
        </Typography>
        <AccordionGroup sx={{ mt: 4 }}>
          {faqs.map((item) => (
            <Accordion
              key={item.q}
              sx={{
                mb: 1,
                bgcolor: landingColors.warm,
                borderRadius: '2px',
                '&:before': { display: 'none' },
              }}
            >
              <AccordionSummary sx={{ fontWeight: 600, fontFamily: landingFonts.body }}>
                {item.q}
              </AccordionSummary>
              <AccordionDetails>
                <Typography level="body-md" sx={{ color: landingColors.sage, lineHeight: 1.65 }}>
                  {item.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </AccordionGroup>
      </Box>
    </Sheet>
  );
}
