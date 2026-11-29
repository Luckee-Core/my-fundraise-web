/**
 * Stable section anchors (do not rename after ship — ADR 025):
 * overview, repositories, architecture, trust-boundary, setup,
 * http-contract, web-routes, oss-patterns, next-steps
 */

import {
  GITHUB_API_URL,
  GITHUB_STORAGE_URL,
  GITHUB_WEB_URL,
  LANDING_BRAND_NAME,
} from '@/packages/landing/content/landing-content';

export const LEARN_PAGE_TITLE = `Learn the system · ${LANDING_BRAND_NAME}`;

export const LEARN_PAGE_DESCRIPTION =
  'How My Fundraise fits together: three repos (web, Express API, Postgres storage), the request flow, trust model, setup, HTTP contract, and routes.';

export const LEARN_HEADING = 'Learn the system';

export const LEARN_LEAD =
  'Architecture, trust model, and setup for a self-hosted fundraise CRM: investor pipeline, graphics TSX studio, and pitch deck coach across three services you run.';

export const LEARN_NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Repositories', href: '#repositories' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Trust boundary', href: '#trust-boundary' },
  { label: 'Setup', href: '#setup' },
  { label: 'HTTP contract', href: '#http-contract' },
  { label: 'Web routes', href: '#web-routes' },
  { label: 'OSS patterns', href: '#oss-patterns' },
  { label: 'Next steps', href: '#next-steps' },
] as const;

// ── overview ─────────────────────────────────────────────────────────

export const LEARN_OVERVIEW_PARAGRAPHS = [
  'My Fundraise is an open-source CRM for founders running a raise. It keeps investors and contacts, carousel graphics, and pitch deck slides in one workspace backed by a Postgres database you own.',
  'AI features — firm-profile extract, contact-sheet extract, and the per-slide coach — run in the Express server with your Anthropic key. The browser never holds secrets.',
] as const;

export const LEARN_CAPABILITY_ROWS = [
  { capability: 'Investor pipeline', where: '/investors, /investor-detail-page', backend: 'Express /api/data/investors, /investor-contacts' },
  { capability: 'AI paste import', where: 'Investor detail', backend: 'Express /api/investor-extract → Anthropic' },
  { capability: 'Graphics studio', where: '/graphics, /graphics-studio', backend: 'Express /api/data/graphics; TSX compiled in the browser' },
  { capability: 'Pitch deck coach', where: '/pitch-decks, /pitch-deck-detail-page', backend: 'Express /api/data/pitch-deck-slides, /api/pitch-deck-slide-studio' },
  { capability: 'Business context', where: '/business-context-page', backend: 'Express /api/data/business-context-sections, /business-facts' },
] as const;

// ── repositories ─────────────────────────────────────────────────────

export const LEARN_REPO_ROWS = [
  {
    name: 'my-fundraise-web',
    href: GITHUB_WEB_URL,
    runsOn: 'Port 3018 (Next.js)',
    owns: 'UI, Redux, src/api clients, graphics preview iframe, this page',
    doesNotOwn: 'Secrets, SQL, business HTTP handlers',
  },
  {
    name: 'my-fundraise-express-server',
    href: GITHUB_API_URL,
    runsOn: 'Port 3019 (Express)',
    owns: '/api/data/* CRUD routes, AI routes, /api-docs.json, Anthropic key',
    doesNotOwn: 'Postgres — it has no pg dependency or DATABASE_URL',
  },
  {
    name: 'my-fundraise-storage-express-server',
    href: GITHUB_STORAGE_URL,
    runsOn: 'Port 3097 (Express + pg)',
    owns: 'migrations/, all CRUD SQL, the /api/storage/v1/invoke whitelist',
    doesNotOwn: 'Browser traffic — only Express calls it',
  },
] as const;

// ── architecture ─────────────────────────────────────────────────────

export const LEARN_REQUEST_FLOW = [
  'A screen in src/packages dispatches a Redux thunk.',
  'The thunk calls a client in src/api/{domain}, which sends HTTP to Express at NEXT_PUBLIC_SERVER_URL.',
  'Express routes the request under /api/data/{entity} to a handler in src/data/{table}/routes.',
  'The handler calls a data function that runs invokeCanonicalDataOperation(\'<operation>\', args).',
  'Storage receives POST /api/storage/v1/invoke, looks the operation up in its registry, and runs the matching SQL function.',
  'Rows come back as { success: true, data } through Express to the thunk, which updates Redux.',
] as const;

export const LEARN_ARCHITECTURE_DIAGRAM = `browser (3018)
  └─ src/api/{domain} ──HTTP──▶ express (3019)  /api/data/{entity}
                                 └─ invokeCanonicalDataOperation('op')
                                      ──POST /api/storage/v1/invoke──▶ storage (3097)
                                                                        └─ registry → SQL → Postgres`;

export const LEARN_ARCHITECTURE_NOTE =
  'Operation names are the contract between Express and storage: an Express data function and the storage function it invokes share the same name.';

// ── trust-boundary ───────────────────────────────────────────────────

export const LEARN_TRUST_POINTS = [
  'Local-first v1: there is no built-in sign-in. Anyone who can reach Express can read and write your data — keep it on localhost or behind your own auth.',
  'The browser talks only to Express. Storage requires an x-storage-secret header on every route except health.',
  'Anthropic and storage secrets live in the Express .env. Never put them in NEXT_PUBLIC_* variables.',
  'Graphics TSX preview compiles and runs pasted code in a sandboxed srcDoc iframe in your browser. Only preview code you trust.',
  'Set CORS_ORIGINS on Express when web and API run on different hosts.',
] as const;

export const LEARN_SECRET_ROWS = [
  { secret: 'ANTHROPIC_API_KEY', allowed: 'Express .env', never: 'Web env, browser bundle' },
  { secret: 'MY_FUNDRAISE_STORAGE_SECRET', allowed: 'Express .env (matches storage STORAGE_DISPATCHER_SECRET)', never: 'Web env, browser bundle' },
  { secret: 'DATABASE_URL', allowed: 'Storage .env', never: 'Express or web' },
] as const;

// ── setup ────────────────────────────────────────────────────────────

export const LEARN_SETUP_STEPS = [
  'Clone the three repos side by side.',
  'Create a Postgres database and apply storage migrations/*.sql in filename order.',
  'Storage .env: PORT=3097, DATABASE_URL, STORAGE_DISPATCHER_SECRET. Start with npm run dev.',
  'Express .env: MY_FUNDRAISE_STORAGE_URL=http://127.0.0.1:3097, MY_FUNDRAISE_STORAGE_SECRET, ANTHROPIC_API_KEY. Start with npm run dev.',
  'Web .env.local: NEXT_PUBLIC_SERVER_URL=http://localhost:3019. Start with npm run dev and open http://localhost:3018.',
] as const;

export const LEARN_SETUP_SNIPPET = `# terminal 1 — storage (3097)
cd my-fundraise-storage-express-server && cp .env.example .env && npm install && npm run dev

# terminal 2 — express (3019)
cd my-fundraise-express-server && cp .env.example .env && npm install && npm run dev

# terminal 3 — web (3018)
cd my-fundraise-web && cp .env.example .env.local && npm install && npm run dev`;

// ── http-contract ────────────────────────────────────────────────────

export const LEARN_HTTP_ROWS = [
  { mount: '/api/data/*', purpose: 'Entity CRUD: investors, investor-contacts, pitch-decks, pitch-deck-slides, graphics, pitch-deck-intro-slide-graphics, business-context-sections, business-facts' },
  { mount: '/api/investor-extract', purpose: 'AI firm-profile and contact-sheet extract' },
  { mount: '/api/pitch-deck-slide-studio', purpose: 'Per-slide AI coach chat + ledger' },
  { mount: '/api/business-context', purpose: 'Business context seed helpers' },
  { mount: '/api/health', purpose: 'Liveness' },
  { mount: '/api-docs.json', purpose: 'Machine-readable route catalog (rendered at /docs/api)' },
] as const;

export const LEARN_RESPONSE_ENVELOPE = '{ success: true, data } | { success: false, error: string }';

// ── web-routes ───────────────────────────────────────────────────────

export const LEARN_ROUTE_ROWS = [
  { path: '/', purpose: 'Marketing landing' },
  { path: '/learn', purpose: 'This system overview' },
  { path: '/investors', purpose: 'Investor list' },
  { path: '/investor-detail-page', purpose: 'Investor detail (id held in Redux, not the URL)' },
  { path: '/graphics', purpose: 'Graphics list' },
  { path: '/graphics-studio', purpose: 'TSX editor + live preview + PNG export' },
  { path: '/pitch-decks', purpose: 'Pitch deck list' },
  { path: '/pitch-deck-detail-page', purpose: 'Slide studio + AI coach' },
  { path: '/business-context-page', purpose: 'Business context facts' },
  { path: '/docs/api', purpose: 'Live API reference from Express /api-docs.json' },
] as const;

// ── oss-patterns ─────────────────────────────────────────────────────

export const LEARN_OSS_POINTS = [
  'Each repo documents its conventions as ADRs in .cursor/architecture/ with agent rules in .cursor/rules/AGENTS.md; Claude Code reads the same rules through CLAUDE.md.',
  'Web: flat Redux layers, no selectors, static *-detail-page routes, one package per screen.',
  'Express + storage: router factories, one handler per file, CRUD-only data folders, no SQL functions or triggers.',
  'MIT licensed. Fork it, rename it, strip the features you do not need.',
] as const;

// ── next-steps ───────────────────────────────────────────────────────

export const LEARN_NEXT_STEPS = [
  { label: 'Open the dashboard', href: '/investors' },
  { label: 'Browse the live API reference', href: '/docs/api' },
  { label: 'Read the web repo on GitHub', href: GITHUB_WEB_URL },
  { label: 'Read the Express repo on GitHub', href: GITHUB_API_URL },
] as const;
