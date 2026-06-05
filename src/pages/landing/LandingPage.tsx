import Head from 'next/head';
import { CssBaseline, CssVarsProvider, GlobalStyles } from '@mui/joy';
import { LandingNavbar } from 'components/landing/LandingNavbar';
import { LandingHero } from 'components/landing/LandingHero';
import { LandingStats } from 'components/landing/LandingStats';
import { LandingEditorial } from 'components/landing/LandingEditorial';
import { LandingHowItWorks } from 'components/landing/LandingHowItWorks';
import { LandingPricing } from 'components/landing/LandingPricing';
import { LandingFaq } from 'components/landing/LandingFaq';
import { LandingCta } from 'components/landing/LandingCta';
import { LandingFooter } from 'components/landing/LandingFooter';
import { landingFonts, landingTheme } from 'components/landing/theme';

export default function LandingPage() {
  return (
    <CssVarsProvider theme={landingTheme} defaultColorScheme="light">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </Head>
      <GlobalStyles
        styles={{
          'html': { scrollBehavior: 'smooth' },
          '.landing-serif': { fontFamily: landingFonts.display },
        }}
      />
      <CssBaseline />
      <LandingNavbar />
      <main>
        <LandingHero />
        <LandingStats />
        <LandingEditorial />
        <LandingHowItWorks />
        <LandingPricing />
        <LandingFaq />
        <LandingCta />
      </main>
      <LandingFooter />
    </CssVarsProvider>
  );
}
