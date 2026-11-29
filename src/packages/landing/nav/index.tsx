'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { INVESTORS_PATH } from '@/config/routes';
import { LandingBrandMark } from '../brand-mark';
import {
  GITHUB_WEB_URL,
  LANDING_NAV_CTA_PRIMARY,
  LANDING_NAV_CTA_SECONDARY,
  LANDING_NAV_LINKS,
} from '../content/landing-content';

/**
 * Sticky landing navigation with desktop links and mobile menu.
 */
export const LandingNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <LandingBrandMark />
        <nav className={styles.desktopNav} aria-label="Main">
          {LANDING_NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
          <a
            href={GITHUB_WEB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navLinkExternal}
          >
            GitHub <ExternalLink className={styles.externalIcon} />
          </a>
        </nav>
        <div className={styles.desktopCtas}>
          <a href="#how-it-works" className={styles.ctaSecondary}>
            {LANDING_NAV_CTA_SECONDARY}
          </a>
          <Link href={INVESTORS_PATH} className={styles.ctaPrimary}>
            {LANDING_NAV_CTA_PRIMARY}
          </Link>
        </div>
        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className={styles.menuIcon} /> : <Menu className={styles.menuIcon} />}
        </button>
      </div>
      {open ? (
        <div className={styles.mobilePanel}>
          <div className={styles.mobileLinks}>
            {LANDING_NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={styles.mobileLink}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={GITHUB_WEB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileLink}
            >
              GitHub
            </a>
            <Link
              href={INVESTORS_PATH}
              className={styles.mobileCta}
              onClick={() => setOpen(false)}
            >
              {LANDING_NAV_CTA_PRIMARY}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
};

const styles = {
  header: `sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur`,
  inner: `
    mx-auto flex h-14 max-w-7xl items-center justify-between px-5
    sm:px-8
  `,
  desktopNav: `
    hidden items-center gap-7 text-sm text-muted-foreground
    md:flex
  `,
  navLink: `cursor-pointer hover:text-foreground transition-colors`,
  navLinkExternal: `inline-flex cursor-pointer items-center gap-1 hover:text-foreground transition-colors`,
  externalIcon: `h-3 w-3`,
  desktopCtas: `
    hidden items-center gap-2
    md:flex
  `,
  ctaSecondary: `
    cursor-pointer rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium
    hover:bg-muted transition-colors
  `,
  ctaPrimary: `
    cursor-pointer rounded-full bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground
    hover:bg-primary-hover transition-colors
  `,
  menuButton: `
    cursor-pointer text-foreground
    md:hidden
  `,
  menuIcon: `h-5 w-5`,
  mobilePanel: `
    border-t border-border bg-background
    md:hidden
  `,
  mobileLinks: `flex flex-col gap-3 px-5 py-4 text-sm`,
  mobileLink: `cursor-pointer text-muted-foreground`,
  mobileCta: `
    mt-2 cursor-pointer rounded-full bg-primary px-3 py-2 text-center font-medium
    text-primary-foreground
  `,
} as const;
