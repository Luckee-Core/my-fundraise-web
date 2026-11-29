import { LEARN_PATH, API_DOCS_PATH } from '@/config/routes';

const githubOrg = process.env.NEXT_PUBLIC_GITHUB_ORG ?? 'Luckee-Core';

export const GITHUB_ORG = githubOrg;

export const GITHUB_WEB_URL =
  process.env.NEXT_PUBLIC_GITHUB_WEB_URL ??
  `https://github.com/${githubOrg}/my-fundraise-web`;

export const GITHUB_API_URL =
  process.env.NEXT_PUBLIC_GITHUB_API_URL ??
  `https://github.com/${githubOrg}/my-fundraise-express-server`;

/** Storage repo is not public yet; set this env var once it is published. */
export const GITHUB_STORAGE_URL = process.env.NEXT_PUBLIC_GITHUB_STORAGE_URL ?? '';

export const LUCKEE_SITE_URL = 'https://luckeeapp.com';

export const LEARN_SETUP_PATH = `${LEARN_PATH}#setup`;

export { LEARN_PATH, API_DOCS_PATH };

export const LANDING_BRAND_NAME = 'My Fundraise';

// Copy rule: short and plain, like luckee-marketing. One-line headings, one sentence per block,
// no implementation detail (that lives on /learn).

// ── Nav ──────────────────────────────────────────────────────────────

export const LANDING_NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Open source', href: '#open-source' },
  { label: 'Learn', href: LEARN_PATH },
] as const;

export const LANDING_NAV_CTA_PRIMARY = 'Open dashboard';
export const LANDING_NAV_CTA_SECONDARY = 'Clone & self-host';

// ── Hero ─────────────────────────────────────────────────────────────

export const LANDING_HERO_KICKER = 'Open-source fundraise CRM';

export const LANDING_HERO_HEADLINE = 'Your investors. Your deck.';
export const LANDING_HERO_HEADLINE_ACCENT = 'One place.';

export const LANDING_HERO_SUB =
  'Track your pipeline, design pitch graphics, and get AI feedback on every slide. Runs on your own machine.';

export const LANDING_HERO_CTA_PRIMARY = 'Open dashboard';
export const LANDING_HERO_CTA_SECONDARY = 'View on GitHub';

// ── 01 Features ──────────────────────────────────────────────────────

export const LANDING_FEATURES_HEADING = 'Everything for the raise.';

export const LANDING_FEATURES = [
  { title: 'Investors', body: 'Firms, contacts, and status in one list.' },
  { title: 'Graphics', body: 'Design carousel images and export PNG.' },
  { title: 'Pitch decks', body: 'Edit slides with an AI coach.' },
] as const;

export const LANDING_INVESTOR_ROWS = [
  { name: 'Northstar Ventures', status: 'in_conversation', updated: 'Mar 12' },
  { name: 'Riverside Capital', status: 'intro_sent', updated: 'Feb 28' },
  { name: 'Westside Angels', status: 'researching', updated: 'Jan 19' },
] as const;

// ── 02 How it works ──────────────────────────────────────────────────

export const LANDING_HOW_HEADING = 'Up in three steps.';

export const LANDING_HOW_STEPS = [
  'Clone the repos.',
  'Start Postgres and the servers.',
  'Open the dashboard.',
] as const;

export const LANDING_HOW_LINK = 'Full setup guide';

// ── 03 Open source ───────────────────────────────────────────────────

export const LANDING_OPEN_SOURCE_HEADING = 'Free to self-host.';

export const LANDING_OPEN_SOURCE_LEAD = 'MIT licensed. Your data stays in your database.';

export const LANDING_REPOS = [
  { tag: 'web', name: 'my-fundraise-web', href: GITHUB_WEB_URL },
  { tag: 'api', name: 'my-fundraise-express-server', href: GITHUB_API_URL },
  { tag: 'storage', name: 'my-fundraise-storage-express-server', href: GITHUB_STORAGE_URL },
] as const;

// ── Final CTA + footer ───────────────────────────────────────────────

export const LANDING_FINAL_CTA_KICKER = 'A Luckee app';
export const LANDING_FINAL_CTA_HEADING = 'Get started.';
export const LANDING_FINAL_CTA_SUB = 'Run it on your machine in minutes.';
export const LANDING_FINAL_CTA_PRIMARY = 'Open dashboard';
export const LANDING_FINAL_CTA_SECONDARY = 'Read the setup guide';

export const LANDING_FOOTER_TAGLINE = 'Open-source fundraise CRM.';
