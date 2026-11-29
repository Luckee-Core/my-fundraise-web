import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INVESTORS_PATH } from '@/config/routes';
import {
  GITHUB_WEB_URL,
  LANDING_HERO_CTA_PRIMARY,
  LANDING_HERO_CTA_SECONDARY,
  LANDING_HERO_HEADLINE,
  LANDING_HERO_HEADLINE_ACCENT,
  LANDING_HERO_KICKER,
  LANDING_HERO_SUB,
} from '../content/landing-content';

/**
 * Landing hero — kicker, short headline, one-line sub, two CTAs.
 */
export const LandingHero = () => {
  return (
    <section id="top" className={styles.section}>
      <div className={styles.gridOverlay} aria-hidden />
      <div className={styles.topLine} aria-hidden />
      <div className={styles.inner}>
        <p className={styles.kicker}>{LANDING_HERO_KICKER}</p>
        <h1 className={styles.heading}>
          {LANDING_HERO_HEADLINE}{' '}
          <span className={styles.accent}>{LANDING_HERO_HEADLINE_ACCENT}</span>
        </h1>
        <p className={styles.sub}>{LANDING_HERO_SUB}</p>
        <div className={styles.ctaRow}>
          <Link href={INVESTORS_PATH} className={styles.ctaPrimary}>
            {LANDING_HERO_CTA_PRIMARY}
            <ArrowRight className={styles.ctaIcon} />
          </Link>
          <a
            href={GITHUB_WEB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaSecondary}
          >
            {LANDING_HERO_CTA_SECONDARY}
          </a>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: `relative overflow-hidden border-b border-border`,
  gridOverlay: `pointer-events-none absolute inset-0 grid-overlay`,
  topLine: `
    absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent
  `,
  inner: `
    relative mx-auto max-w-7xl px-5 pt-20 pb-16
    sm:px-8
    md:pt-28 md:pb-24
  `,
  kicker: `kicker`,
  heading: `
    mt-5 max-w-4xl text-4xl font-semibold tracking-tight leading-[1.05]
    sm:text-5xl
    md:text-6xl
  `,
  accent: `text-primary`,
  sub: `
    mt-6 max-w-xl text-base text-muted-foreground leading-relaxed
    sm:text-lg
  `,
  ctaRow: `mt-8 flex flex-wrap gap-3`,
  ctaPrimary: `
    inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm
    font-medium text-primary-foreground hover:bg-primary-hover transition-colors
  `,
  ctaIcon: `h-4 w-4`,
  ctaSecondary: `
    inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background
    px-5 py-2.5 text-sm font-medium hover:bg-muted transition-colors
  `,
} as const;
