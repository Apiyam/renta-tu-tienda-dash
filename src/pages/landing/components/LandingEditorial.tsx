import { Box, Sheet, Typography } from '@mui/joy';
import Check from '@mui/icons-material/Check';
import { editorialSection, editorialStories, pillars } from '../constants';
import { landingColors, landingFonts } from '../theme';

export function LandingEditorial() {
  return (
    <Sheet id="beneficios" sx={{ py: { xs: 8, md: 12 }, bgcolor: landingColors.warm }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 5 } }}>
        <Box sx={{ maxWidth: 720, mb: { xs: 6, md: 8 } }}>
          <Typography
            level="body-sm"
            sx={{
              color: landingColors.copper,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {editorialSection.eyebrow}
          </Typography>
          <Typography
            component="h2"
            className="landing-serif"
            sx={{
              mt: 1.5,
              fontSize: { xs: '2rem', md: '2.75rem' },
              fontWeight: 400,
              lineHeight: 1.15,
              color: landingColors.ink,
              whiteSpace: 'pre-line',
            }}
          >
            {editorialSection.title}
          </Typography>
          <Typography
            level="body-lg"
            sx={{
              mt: 2,
              color: landingColors.sage,
              lineHeight: 1.7,
              maxWidth: 560,
              fontFamily: landingFonts.body,
            }}
          >
            {editorialSection.intro}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 6 }}>
          {pillars.map((text) => (
            <Box
              key={text}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 1,
                borderRadius: '2rem',
                border: '1px solid',
                borderColor: landingColors.linen,
                bgcolor: landingColors.white,
              }}
            >
              <Check sx={{ fontSize: 18, color: landingColors.copper }} />
              <Typography level="body-sm" sx={{ fontWeight: 500, color: landingColors.ink }}>
                {text}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 8, md: 12 } }}>
          {editorialStories.map((story, index) => {
            const imageFirst = story.align === 'left';
            return (
              <Box
                key={story.id}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
                  gap: { xs: 3, md: 5 },
                  alignItems: 'center',
                  direction: imageFirst ? undefined : 'rtl',
                  '& > *': { direction: 'ltr' },
                }}
              >
                <Box
                  sx={{
                    position: 'relative',
                    borderRadius: '2px',
                    overflow: 'hidden',
                    aspectRatio: { xs: '5/4', md: '6/5' },
                    bgcolor: landingColors.charcoal,
                  }}
                >
                  <Box
                    component="img"
                    src={story.photo}
                    alt={story.photoAlt}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      filter: index === 1 ? 'contrast(1.02)' : undefined,
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '35%',
                      background: 'linear-gradient(transparent, rgba(10,10,11,0.5))',
                    }}
                  />
                </Box>

                <Box sx={{ py: { md: 2 }, pr: imageFirst ? 0 : { md: 2 }, pl: imageFirst ? { md: 2 } : 0 }}>
                  <Typography
                    level="body-sm"
                    sx={{
                      color: landingColors.copper,
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {story.kicker}
                  </Typography>
                  <Typography
                    component="h3"
                    className="landing-serif"
                    sx={{
                      mt: 1.5,
                      fontSize: { xs: '1.65rem', md: '2rem' },
                      fontWeight: 400,
                      lineHeight: 1.2,
                      color: landingColors.ink,
                    }}
                  >
                    {story.title}
                  </Typography>
                  <Typography
                    level="body-md"
                    sx={{
                      mt: 2,
                      color: landingColors.sage,
                      lineHeight: 1.7,
                      maxWidth: 440,
                      fontFamily: landingFonts.body,
                    }}
                  >
                    {story.body}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Sheet>
  );
}
