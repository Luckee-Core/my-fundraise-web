# Architecture Documentation

Architecture Decision Records (ADRs) for **My Fundraise Web** — nextjs-template conventions (001–017) plus product ADRs (018–025).

## Why ADRs?

ADRs keep implementation consistent by documenting:

- **What** standard we follow
- **Why** we chose it
- **How** to apply it in everyday development

## ADR index (on-disk)

### Shared conventions from nextjs-template (001–008, 010–012, 014–017)

1. [001 – Redux patterns](./001-redux-patterns.md) — Flat layers, manual thunks, **zero selector functions**.
2. [002 – Component composition](./002-component-composition.md) — Thin app routes, `src/packages/`.
3. [003 – Styling rules](./003-styling-rules.md) — Styles object + template literals.
4. [004 – API integration](./004-api-integration.md) — `src/api/` clients, thunks only (My Fundraise HTTP details in **022**).
5. [005 – File organization](./005-file-organization.md) — kebab-case, static detail routes.
6. [006 – Constants and utilities](./006-constants-utilities.md) — Generic formatters only (not table-specific).
7. [007 – Starter template layout](./007-starter-template-layout.md) — Minimal shipped store and folder growth path.
8. [008 – Detail page routing](./008-detail-page-routing.md) — `{entity}-detail-page`, no `[id]` routes.
10. [010 – Public content reads from Express](./010-public-blog-express-fetch.md) — Server Component reads + Redux list hydration.
11. [011 – Domain models (`src/model`)](./011-domain-models.md) — persisted entity types; one folder per table entity (`{entity}/index.ts`).
12. [012 – Package form inputs](./012-package-form-inputs.md) — `{form}/inputs/{field}`, `filters/inputs/{field}`, zero-prop modals, `{collection}/row/`.
14. [014 – Stripe Checkout return](./014-stripe-checkout-return.md) — template parity; **not wired** in My Fundraise.
15. [015 – No SQL functions](./015-no-sql-functions.md) — this app does not own schema; no SQL functions or migration files.
16. [016 – Interactive cursor affordance](./016-interactive-cursor-affordance.md) — `cursor-pointer` on buttons and clickable rows.
17. [017 – Floating menus and overflow](./017-floating-menus-and-overflow.md) — per-component menu styles; portal menus in tables; no shared style barrels.

### Product (018–025)

18. [018 – Portaled menu position](./018-portal-position-styles.md) — `--floating-menu-*` CSS variables (only allowed inline `style` besides 020).
19. [019 – App shell and flat sidebar](./019-app-shell-flat-sidebar.md) — `AppLayout`, Investors / Graphics / Pitch Decks nav.
20. [020 – Graphics TSX preview](./020-graphics-tsx-preview.md) — iframe compile pipeline + PNG export.
21. [021 – Package layout (My Fundraise)](./021-package-layout.md) — Screen map, utils in packages.
22. [022 – Express companion API](./022-express-companion-api.md) — Browser → my-fundraise-express-server via `src/api/**`.
23. [023 – List filters (ops parity)](./023-list-filters-ops-parity.md) — `store/filters/`, `listFilterBarStyles`.
24. [024 – Landing page conventions](./024-landing-page-conventions.md) — Luckee tokens, BrandLogo, icons, shared section set; orange on landing/learn only.
25. [025 – Learn system overview](./025-learn-system-overview-page.md) — static `/learn`, stable anchors, no backend calls.

## How to use

1. Open the ADR most relevant to your feature.
2. Follow the approved patterns in implementation.
3. Add new ADRs here whenever architectural decisions change—and **update this index** when you do.
