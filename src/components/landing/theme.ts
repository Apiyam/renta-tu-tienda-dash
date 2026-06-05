import { extendTheme } from '@mui/joy/styles';

export const landingColors = {
  ink: '#0a0a0b',
  charcoal: '#161618',
  warm: '#f6f3ed',
  linen: '#ebe6dc',
  copper: '#b8734a',
  copperDark: '#9a5f42',
  copperLight: '#d4956c',
  sage: '#5c6b62',
  mist: '#8a9199',
  white: '#ffffff',
};

export const landingFonts = {
  display: '"Instrument Serif", Georgia, "Times New Roman", serif',
  body: '"DM Sans", system-ui, sans-serif',
};

export const landingTheme = extendTheme({
  fontFamily: {
    display: landingFonts.display,
    body: landingFonts.body,
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          500: landingColors.copper,
          600: landingColors.copperDark,
          solidBg: landingColors.copper,
          solidColor: landingColors.white,
          softBg: '#f0e0d6',
          softColor: landingColors.ink,
        },
        background: {
          body: landingColors.warm,
          surface: landingColors.white,
          level1: landingColors.linen,
        },
        text: {
          primary: landingColors.ink,
          secondary: landingColors.sage,
        },
      },
    },
  },
});
