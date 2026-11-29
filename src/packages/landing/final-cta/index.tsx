import Link from 'next/link';
import { INVESTORS_PATH } from '@/config/routes';
import {
  LANDING_FINAL_CTA_HEADING,
  LANDING_FINAL_CTA_KICKER,
  LANDING_FINAL_CTA_PRIMARY,
  LANDING_FINAL_CTA_SECONDARY,
  LANDING_FINAL_CTA_SUB,
  LEARN_SETUP_PATH,
} from '../content/landing-content';

/**
 * Closing dark CTA band.
 */
export const LandingFinalCta = () => {
  return (
    <section className={styles.section}>
      <div className={styles.gridOverlay} aria-hidden />
      <div className={styles.inner}>
        <p className={styles.kicker}>{LANDING_FINAL_CTA_KICKER}</p>
        <h2 className={styles.heading}>{LANDING_FINAL_CTA_HEADING}</h2>
        <p className={styles.sub}>{LANDING_FINAL_CTA_SUB}</p>
        <div className={styles.ctaRow}>
          <Link href={INVESTORS_PATH} className={styles.ctaPrimary}>
            {LANDING_FINAL_CTA_PRIMARY}
          </Link>
          <Link href={LEARN_SETUP_PATH} className={styles.ctaSecondary}>
            {LANDING_FINAL_CTA_SECONDARY}
          </Link>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: `relative overflow-hidden bg-foreground text-background`,
  gridOverlay: `pointer-events-none absolute inset-0 grid-overlay-dark`,
  inner: `
    relative mx-auto max-w-7xl px-5 py-24 text-center
    sm:px-8
    md:py-32
  `,
  kicker: `kicker`,
  heading: `
    mt-5 text-4xl font-semibold tracking-tight
    md:text-5xl
  `,
  sub: `mx-auto mt-4 max-w-xl text-sm text-background/70`,
  ctaRow: `mt-8 flex flex-wrap justify-center gap-3`,
  ctaPrimary: `
    inline-flex cursor-pointer rounded-full bg-primary px-5 py-2.5 text-sm font-medium
    text-primary-foreground hover:bg-primary-hover transition-colors
  `,
  ctaSecondary: `
    inline-flex cursor-pointer rounded-full border border-background/30 px-5 py-2.5 text-sm
    font-medium hover:bg-background/10 transition-colors
  `,
} as const;
