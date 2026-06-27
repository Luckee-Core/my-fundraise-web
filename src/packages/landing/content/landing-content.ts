const githubOrg = process.env.NEXT_PUBLIC_GITHUB_ORG ?? 'Luckee-Core';

export const GITHUB_WEB_URL =
  process.env.NEXT_PUBLIC_GITHUB_WEB_URL ??
  `https://github.com/${githubOrg}/my-fundraise-web`;

export const GITHUB_API_URL =
  process.env.NEXT_PUBLIC_GITHUB_API_URL ??
  `https://github.com/${githubOrg}/my-fundraise-express-server`;

export const DOCS_URL = process.env.NEXT_PUBLIC_DOCS_URL ?? '/docs/api';

export const LANDING_BRAND_NAME = 'My Fundraise';

export const LANDING_HERO_KICKER = 'Open source · Self-hostable · Your Supabase';

export const LANDING_HERO_HEADLINE =
  'Investor lists should not live in three spreadsheets and a Figma export.';

export const LANDING_HERO_HEADLINE_ACCENT =
  'One CRM for pipeline, deck graphics, and slide copy.';

export const LANDING_HERO_SUB =
  'I built this when outreach notes, carousel graphics, and intro-deck slides scattered across Google Docs and design files. Track investors and contacts, paste-import firm profiles with AI, edit carousel graphics in a TSX studio with live preview, and coach each slide with per-slide AI chat — on your Supabase, not a vendor CRM.';

export const LANDING_HERO_CTA_PRIMARY = 'Open investors';
export const LANDING_HERO_CTA_SECONDARY = 'See features';

export const LANDING_HERO_STATS = [
  { h: 'Investor pipeline', s: 'Firms, contacts, status — one table' },
  { h: 'Graphics studio', s: 'TSX editor, live preview, PNG export' },
  { h: 'Pitch deck coach', s: 'Per-slide AI chat on your deck copy' },
] as const;

export const LANDING_NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Investors', href: '#investors' },
  { label: 'Graphics', href: '#graphics' },
  { label: 'Open source', href: '#open-source' },
  { label: 'Docs', href: DOCS_URL },
] as const;

export const LANDING_OVERVIEW_HEADING = 'Every firm you are chasing gets';
export const LANDING_OVERVIEW_HEADING_ACCENT = 'a row — not another tab.';

export const LANDING_OVERVIEW_LEAD =
  'The dashboard lists every investor in your pipeline. Open one, see contacts, paste a LinkedIn blurb for AI extract, and jump to graphics or pitch decks without re-typing the company name.';

export const LANDING_OVERVIEW_BULLETS = [
  'Investor + contact CRUD under one sidebar',
  'AI paste-import for firm profile and contacts',
  'Graphics and pitch decks linked to the same workspace',
  'Business context facts feed slide copy',
] as const;

export const LANDING_INVESTOR_ROWS = [
  { name: 'Northstar Ventures', status: 'in_conversation', updated: 'Mar 12' },
  { name: 'Riverside Capital', status: 'intro_sent', updated: 'Feb 28' },
  { name: 'Westside Angels', status: 'researching', updated: 'Jan 19' },
] as const;

export const LANDING_INVESTORS_HEADING = 'Pipeline you can';
export const LANDING_INVESTORS_HEADING_ACCENT = 'update — not re-build.';

export const LANDING_INVESTORS_LEAD =
  'Track status from researching through intro sent to in conversation. Add contacts per firm. Paste a block of text from a website or email and let AI extract structured fields you review before saving.';

export const LANDING_INVESTORS_ITEMS = [
  { title: 'Investor + contacts', body: 'One firm, many contacts — titles and emails stay with the investor row.' },
  { title: 'AI paste import', body: 'Drop unstructured text; get name, thesis, and contact candidates to confirm.' },
  { title: 'Static detail routes', body: 'Open detail from the list; Redux holds current id — no /investors/[uuid] URLs.' },
] as const;

export const LANDING_GRAPHICS_HEADING = 'Carousel graphics in a TSX studio —';
export const LANDING_GRAPHICS_HEADING_ACCENT = 'preview before you export PNG.';

export const LANDING_GRAPHICS_LEAD =
  'Edit React TSX for LinkedIn carousels and deck slides. Live preview in the browser, export PNG when it looks right. Optional Cursor agent generation on Express when you wire API keys.';

export const LANDING_GRAPHICS_NOTE =
  'TSX preview executes code in your browser. Only run previews from sources you trust.';

export const LANDING_GRAPHICS_ITEMS = [
  'Babel standalone compiles TSX client-side',
  'Studio draft metadata saved to Supabase',
  'html2canvas PNG export from preview pane',
] as const;

export const LANDING_PITCH_DECKS_HEADING = 'Intro deck slides with';
export const LANDING_PITCH_DECKS_HEADING_ACCENT = 'a coach per slide.';

export const LANDING_PITCH_DECKS_LEAD =
  'Build a pitch deck version, edit slide TSX in a split editor, and chat with AI about the hook on slide 3 without losing the rest of the deck. Templates for blank slides or structured intro layouts.';

export const LANDING_PITCH_DECK_SLIDES = [
  { n: 1, title: 'Cover — company + tagline', status: 'draft' },
  { n: 2, title: 'Problem — why now', status: 'reviewing' },
  { n: 3, title: 'Solution — product snapshot', status: 'draft' },
] as const;

export const LANDING_ARCHITECTURE_HEADING = 'Next.js web, Express API,';
export const LANDING_ARCHITECTURE_HEADING_ACCENT = 'your Supabase — Lead Studio wiring.';

export const LANDING_ARCHITECTURE_LEAD =
  'The browser calls Express directly via NEXT_PUBLIC_SERVER_URL (port 3009). Express holds the service role key and Anthropic key. You run SQL migrations on your Supabase project. Two repos, one wire contract — no Next rewrites.';

export const LANDING_ARCHITECTURE_CARD_TITLE = 'Clone both repos, run SQL, start two terminals';

export const LANDING_CLI_SNIPPET = `# terminal 1 — Express (port 3009)
git clone ${GITHUB_API_URL}.git
cd my-fundraise-express-server
cp .env.example .env   # SUPABASE_* + ANTHROPIC_*
npm install && npm run dev

# terminal 2 — Web (port 3000)
git clone ${GITHUB_WEB_URL}.git
cd my-fundraise-web
cp .env.example .env.local
npm install && npm run dev

# open http://localhost:3000`;

export const LANDING_OPEN_SOURCE_HEADING = 'MIT license.';
export const LANDING_OPEN_SOURCE_HEADING_ACCENT = 'Fork it, self-host it, strip what you do not need.';

export const LANDING_OPEN_SOURCE_LEAD =
  'No database credentials in the browser bundle. Set CORS_ORIGINS on Express when you deploy web and API on different hosts. Governance and threat model in SECURITY.md — read it before you expose the API.';

export const LANDING_REPOS = [
  {
    tag: 'web',
    name: 'my-fundraise-web',
    body: 'Next.js CRM, Redux, graphics TSX studio, pitch deck editor, /docs/api reference.',
    href: GITHUB_WEB_URL,
  },
  {
    tag: 'api',
    name: 'my-fundraise-express-server',
    body: 'Express /api/data/* CRUD, investor extract, slide studio, GET /api-docs.json.',
    href: GITHUB_API_URL,
  },
] as const;

export const LANDING_FINAL_CTA_KICKER = 'Get started';

export const LANDING_FINAL_CTA_HEADING = 'Run it locally.';
export const LANDING_FINAL_CTA_HEADING_ACCENT = 'Keep the pipeline in your Supabase.';

export const LANDING_FOOTER_TAGLINE =
  'Open-source fundraise CRM — investors, graphics studio, pitch deck coach. Not investment advice.';
