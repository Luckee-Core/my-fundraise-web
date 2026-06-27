import { LandingArchitectureSection } from './architecture-section';
import { LandingFinalCta } from './final-cta';
import { LandingFooter } from './footer';
import { LandingGraphicsSection } from './graphics-section';
import { LandingHero } from './hero';
import { LandingInvestorsSection } from './investors-section';
import { LandingNav } from './nav';
import { LandingOpenSourceSection } from './open-source-section';
import { LandingOverview } from './overview';
import { LandingPitchDecksSection } from './pitch-decks-section';

/**
 * Marketing home — hero, features, architecture, open source, CTA.
 */
export const MarketingLanding = () => {
  return (
    <div className={styles.page}>
      <LandingNav />
      <main>
        <LandingHero />
        <LandingOverview />
        <LandingInvestorsSection />
        <LandingGraphicsSection />
        <LandingPitchDecksSection />
        <LandingArchitectureSection />
        <LandingOpenSourceSection />
        <LandingFinalCta />
      </main>
      <LandingFooter />
    </div>
  );
};

const styles = {
  page: `min-h-screen bg-background text-foreground antialiased`,
};
