import Link from 'next/link';
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline';
import { Box, Button, Card, CardContent, Chip, Grid, Sheet, Typography } from '@mui/joy';
import { plans, pricingSection } from '../constants';
import { landingColors, landingFonts } from '../theme';

function formatMxn(value: number) {
  return `$${value.toLocaleString('es-MX')} MXN`;
}

export function LandingPricing() {
  return (
    <Sheet id="planes" sx={{ py: { xs: 8, md: 12 }, bgcolor: landingColors.warm }}>
      <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 2.5, md: 5 } }}>
        <Box sx={{ textAlign: 'center', maxWidth: 520, mx: 'auto' }}>
          <Typography
            level="body-sm"
            sx={{
              color: landingColors.copper,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {pricingSection.eyebrow}
          </Typography>
          <Typography
            component="h2"
            className="landing-serif"
            sx={{
              mt: 1.5,
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 400,
              color: landingColors.ink,
              whiteSpace: 'pre-line',
            }}
          >
            {pricingSection.title}
          </Typography>
          <Typography level="body-md" sx={{ mt: 2, color: landingColors.sage, fontFamily: landingFonts.body, lineHeight: 1.65 }}>
            {pricingSection.subtitle}
          </Typography>
        </Box>

        <Grid container spacing={3} sx={{ mt: 5, justifyContent: 'center' }}>
          {plans.map((plan) => (
            <Grid key={plan.id} xs={12} md={5}>
              <Card
                variant="plain"
                sx={{
                  height: '100%',
                  bgcolor: plan.highlight ? landingColors.ink : landingColors.white,
                  color: plan.highlight ? landingColors.white : landingColors.ink,
                  border: '1px solid',
                  borderColor: plan.highlight ? landingColors.ink : landingColors.linen,
                  borderRadius: '2px',
                  boxShadow: plan.highlight ? '0 24px 48px rgba(10,10,11,0.12)' : 'none',
                  position: 'relative',
                }}
              >
                {plan.highlight && 'badge' in plan ? (
                  <Chip
                    size="sm"
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      bgcolor: landingColors.copper,
                      color: '#fff',
                      fontWeight: 600,
                    }}
                  >
                    {plan.badge}
                  </Chip>
                ) : null}
                <CardContent sx={{ p: 3.5 }}>
                  <Typography level="title-lg" sx={{ fontWeight: 600, fontFamily: landingFonts.body }}>
                    {plan.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 2 }}>
                    <Typography
                      className="landing-serif"
                      sx={{ fontSize: '2.75rem', lineHeight: 1 }}
                    >
                      {formatMxn(plan.price)}
                    </Typography>
                    <Typography
                      level="body-md"
                      sx={{ color: plan.highlight ? 'rgba(255,255,255,0.65)' : landingColors.sage }}
                    >
                      / {plan.period}
                    </Typography>
                  </Box>
                  {'savings' in plan && plan.savings ? (
                    <Typography level="body-sm" sx={{ mt: 1, color: landingColors.copper, fontWeight: 600 }}>
                      {plan.savings}
                    </Typography>
                  ) : null}

                  <Box component="ul" sx={{ m: 0, mt: 3, pl: 0, listStyle: 'none' }}>
                    {plan.perks.map((perk) => (
                      <Box
                        component="li"
                        key={perk}
                        sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', py: 0.75 }}
                      >
                        <CheckCircleOutline
                          sx={{
                            fontSize: 20,
                            color: plan.highlight ? landingColors.copperLight : landingColors.copper,
                            mt: 0.25,
                          }}
                        />
                        <Typography level="body-md" sx={{ fontFamily: landingFonts.body }}>
                          {perk}
                        </Typography>
                      </Box>
                    ))}
                  </Box>

                  <Button
                    component={Link}
                    href="/clientes/login"
                    fullWidth
                    size="lg"
                    sx={{
                      mt: 3,
                      bgcolor: plan.highlight ? landingColors.copper : landingColors.ink,
                      fontWeight: 600,
                      '&:hover': {
                        bgcolor: plan.highlight ? landingColors.copperDark : landingColors.charcoal,
                      },
                    }}
                  >
                    Elegir {plan.name.toLowerCase()}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Sheet>
  );
}
