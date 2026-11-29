import Link from 'next/link';
import { INVESTORS_PATH } from '@/config/routes';
import { LandingBrandMark } from '@/packages/landing/brand-mark';
import { LEARN_HEADING, LEARN_LEAD } from './content/learn-content';
import { learnStyles } from './learn-styles';
import { LearnSectionNav } from './section-nav';
import { LearnArchitectureSection } from './sections/architecture';
import { LearnHttpContractSection } from './sections/http-contract';
import { LearnNextStepsSection } from './sections/next-steps';
import { LearnOssPatternsSection } from './sections/oss-patterns';
import { LearnOverviewSection } from './sections/overview';
import { LearnRepositoriesSection } from './sections/repositories';
import { LearnSetupSection } from './sections/setup';
import { LearnTrustSection } from './sections/trust-boundary';
import { LearnWebRoutesSection } from './sections/web-routes';

/**
 * Static system overview for My Fundraise (/learn). No Redux, no backend calls (ADR 025).
 */
export const LearnPage = () => {
  return (
    <div className={learnStyles.page}>
      <header className={learnStyles.header}>
        <div className={learnStyles.headerInner}>
          <LandingBrandMark href="/" />
          <div className={learnStyles.headerLinks}>
            <Link href="/#how-it-works" className={learnStyles.headerLink}>
              Setup
            </Link>
            <Link href={INVESTORS_PATH} className={learnStyles.headerLink}>
              Dashboard
            </Link>
            <Link href="/" className={learnStyles.headerLink}>
              Home
            </Link>
          </div>
        </div>
      </header>

      <div className={learnStyles.layout}>
        <aside className={learnStyles.aside} aria-label="Section navigation">
          <LearnSectionNav variant="aside" />
        </aside>

        <div className={learnStyles.main}>
          <LearnSectionNav variant="mobile" />
          <p className={learnStyles.kicker}>System overview</p>
          <h1 className={learnStyles.h1}>{LEARN_HEADING}</h1>
          <p className={learnStyles.lead}>{LEARN_LEAD}</p>

          <LearnOverviewSection />
          <LearnRepositoriesSection />
          <LearnArchitectureSection />
          <LearnTrustSection />
          <LearnSetupSection />
          <LearnHttpContractSection />
          <LearnWebRoutesSection />
          <LearnOssPatternsSection />
          <LearnNextStepsSection />
        </div>
      </div>
    </div>
  );
};
