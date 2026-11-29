# 025 – Learn system overview page (`/learn`)

## Status

Accepted

## Context

Sibling Luckee apps (mac-manager ADR 013, innertube ADR 015, qr-codes ADR 014, my-many-domains ADR 040) ship a single static `/learn` page that explains architecture, trust, setup, and the wire contract to operators and coding agents. My Fundraise spans three repos, so the explanation does not fit on the landing page.

## Decision

### Route

| Path | UI |
|------|-----|
| `/learn` | `src/app/learn/page.tsx` → `LearnPage` from `src/packages/learn/` |

- Outside `(dashboard)`: no `AppLayout`, no Redux, **no backend calls** — must render with Express down.
- `LEARN_PATH` in `src/config/routes.ts`; landing nav label **Learn**; footer link "System overview".
- `/docs/api` stays: it renders the live Express `/api-docs.json` catalog. `/learn#http-contract` links to it. No redirects.

### Layout

- `index.tsx` — sticky header (brand mark → `/`, Setup, Dashboard, Home), aside TOC `lg:w-52`, main `max-w-3xl`.
- `section-nav/` — aside + mobile pill variants.
- `learn-styles.ts` — shared `learnStyles` tokens (same keys as sibling apps).
- `sections/{section}/index.tsx` — one folder per section.
- `content/learn-content.ts` — all prose and tables.

### Stable anchors

`overview`, `repositories`, `architecture`, `trust-boundary`, `setup`, `http-contract`, `web-routes`, `oss-patterns`, `next-steps`. Do not rename after ship; they are listed at the top of `learn-content.ts`.

## Consequences

- New services, env vars, or routes must be reflected in `learn-content.ts` in the same change.
- Unpublished repos render as plain text, not links.

## Related

- [024 – Landing page conventions](./024-landing-page-conventions.md)
- [021 – Package layout](./021-package-layout.md)
- my-fundraise-express-server ADR 012 (API docs catalog)
