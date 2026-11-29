import Link from 'next/link';
import { INVESTORS_PATH } from '@/config/routes';
import { LandingBrandMark } from '../brand-mark';
import {
  API_DOCS_PATH,
  GITHUB_WEB_URL,
  LANDING_FOOTER_TAGLINE,
  LEARN_PATH,
  LUCKEE_SITE_URL,
} from '../content/landing-content';

/**
 * Landing page footer — brand, Product / Learn columns, Luckee wordmark.
 */
export const LandingFooter = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <LandingBrandMark />
          <p className={styles.tagline}>{LANDING_FOOTER_TAGLINE}</p>
        </div>
        <div className={styles.cols}>
          <div>
            <p className={styles.colTitle}>Product</p>
            <Link href={INVESTORS_PATH} className={styles.colLink}>
              Open dashboard
            </Link>
            <a href="#how-it-works" className={styles.colLink}>
              Setup
            </a>
            <a
              href={GITHUB_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.colLink}
            >
              GitHub
            </a>
          </div>
          <div>
            <p className={styles.colTitle}>Learn</p>
            <Link href={LEARN_PATH} className={styles.colLink}>
              System overview
            </Link>
            <Link href={API_DOCS_PATH} className={styles.colLink}>
              API reference
            </Link>
          </div>
        </div>
        <a
          href={LUCKEE_SITE_URL}
          className={styles.wordmark}
          target="_blank"
          rel="noopener noreferrer"
        >
          Luckee
        </a>
      </div>
    </footer>
  );
};

const styles = {
  footer: `border-t border-border`,
  inner: `
    mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-8 px-5 py-12
    sm:px-8
  `,
  tagline: `mt-3 max-w-sm text-sm text-muted-foreground`,
  cols: `flex gap-12`,
  colTitle: `text-xs font-semibold uppercase tracking-wide text-muted-foreground`,
  colLink: `mt-2 block cursor-pointer text-sm hover:text-primary`,
  wordmark: `
    cursor-pointer text-sm font-semibold tracking-tight text-foreground
    hover:text-primary transition-colors
  `,
} as const;
