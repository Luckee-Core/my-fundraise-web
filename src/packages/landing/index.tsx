import { LandingFeatures } from './features';
import { LandingFinalCta } from './final-cta';
import { LandingFooter } from './footer';
import { LandingHero } from './hero';
import { LandingHowItWorks } from './how-it-works';
import { LandingNav } from './nav';
import { LandingOpenSourceSection } from './open-source-section';

/**
 * Marketing home — Luckee app landing layout shared with sibling apps (ADR 024).
 */
export const MarketingLanding = () => {
  return (
    <div className={styles.page}>
      <LandingNav />
      <main>
        <LandingHero />
        <LandingFeatures />
        <LandingHowItWorks />
        <LandingOpenSourceSection />
        <LandingFinalCta />
      </main>
      <LandingFooter />
    </div>
  );
};

const styles = {
  page: `min-h-screen bg-background text-foreground antialiased`,
} as const;
