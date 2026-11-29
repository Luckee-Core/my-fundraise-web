# My Fundraise Web — Agent Rules (nextjs-template conventions)

BEFORE implementing ANY feature, you MUST:
1. Read `.cursor/architecture/README.md`.
2. Read the relevant ADRs (**001–008**, **010–012**, **014–017**) and product ADRs (**018–025**).
3. Follow documented patterns EXACTLY; if no pattern exists, add an ADR first.

## Redux — zero selector functions

- **No** `createSelector`, Reselect, `src/store/selectors/`, or `**/selectors.ts`.
- **`useAppSelector` only** as `(state) => state.<sliceKey>` — one whole top-level slice per call, **no** transforms inside the callback.
- **Derive** with `useMemo` in components (`Object.values`, `[id]` lookup, filters, joins).
- **No** view-models or joined row types stored in Redux.

## Routing — static detail pages

- **Never** `src/app/{entity}/[id]/page.tsx` or `[orderId]` dynamic segments.
- **Use** `src/app/{entity}-detail-page/page.tsx` (e.g. `/order-detail-page`).
- Detail screen reads **`current*`** from Redux; open via thunk + `router.push(DETAIL_PAGE_PATH)`.
- **No** `useParams` / `useSearchParams` for entity id on detail pages.

## Utils — generic only

- `src/utils/{capability}/` — `date/`, `string/`, `number/` (formatters, parsers, clamps).
- **Not** `src/utils/{table}/` — no `utils/orders/format-order-status.ts`.
- Table/screen-specific formatters live in **`src/packages/{feature}/`**.

## Non-negotiable rules

### Redux
1. Flat layers: `dumps/`, `current/`, `builders/`, `config/`, plus `filters/` for list filter state per [001](../architecture/001-redux-patterns.md) and [023](../architecture/023-list-filters-ops-parity.md).
2. Manual thunks only (`AppThunk<Promise<200 | 400 | 500>>`); no `createAsyncThunk`.
3. Async side effects in thunks only, not components.
4. Form save thunks take no payload — read `current*` via `getState()` per [012](../architecture/012-package-form-inputs.md).

### Components
1. Thin `src/app/**/page.tsx`; feature UI in `src/packages/<feature>/`.
2. Shared UI in `src/components/`.
3. Call thunks directly — no custom hooks that only wrap thunks.
4. `export const` components; `type` not `interface`.
5. Package tables use `{collection}/index.tsx` + `row/index.tsx`; form modals take no props per [012](../architecture/012-package-form-inputs.md). Custom floating menus: dedicated component + local `styles` per [017](../architecture/017-floating-menus-and-overflow.md).

### Styling
1. Styles object pattern per [003](../architecture/003-styling-rules.md).
2. No inline `style={{}}` or per-component CSS modules. Only exceptions: `--floating-menu-*` CSS variables ([018](../architecture/018-portal-position-styles.md)) and graphics preview scale ([020](../architecture/020-graphics-tsx-preview.md)).

### API
1. Outbound HTTP only via **`src/api/{domain}/`** → **my-fundraise-express-server** (`NEXT_PUBLIC_SERVER_URL`) per [022](../architecture/022-express-companion-api.md); `ApiResponse<T>` = `{ success, data?, error? }`.
2. Components dispatch thunks only; thunks call `src/api/**`.
3. **No** business CRUD in `src/app/api/**` route handlers unless a future ADR adds same-origin proxy/auth.
4. **Never** put Supabase service-role, Anthropic, or storage secrets in `NEXT_PUBLIC_*`.

### Files
1. kebab-case, one export per file; package entry `index.tsx`, optional `index.ts` barrels inside subfolders per [005](../architecture/005-file-organization.md).
3. Screen packages and their routes per [021](../architecture/021-package-layout.md); app shell per [019](../architecture/019-app-shell-flat-sidebar.md).
2. Persisted entities in `src/model/{entity}/` per [011](../architecture/011-domain-models.md).

## Quick reference

- [001 – Redux patterns](../architecture/001-redux-patterns.md)
- [002 – Component composition](../architecture/002-component-composition.md)
- [006 – Constants & utilities](../architecture/006-constants-utilities.md)
- [008 – Detail page routing](../architecture/008-detail-page-routing.md)
- [007 – Starter layout](../architecture/007-starter-template-layout.md)
- [010 – Public Express reads](../architecture/010-public-blog-express-fetch.md)
- [011 – Domain models](../architecture/011-domain-models.md)
- [012 – Package form inputs](../architecture/012-package-form-inputs.md)
- [014 – Stripe Checkout return](../architecture/014-stripe-checkout-return.md)
- [015 – No SQL functions](../architecture/015-no-sql-functions.md)
- [016 – Interactive cursor](../architecture/016-interactive-cursor-affordance.md)
- [017 – Floating menus and overflow](../architecture/017-floating-menus-and-overflow.md)
- [018 – Portaled menu position](../architecture/018-portal-position-styles.md)
- [019 – App shell and flat sidebar](../architecture/019-app-shell-flat-sidebar.md)
- [020 – Graphics TSX preview](../architecture/020-graphics-tsx-preview.md)
- [021 – Package layout](../architecture/021-package-layout.md)
- [022 – Express companion API](../architecture/022-express-companion-api.md)
- [023 – List filters](../architecture/023-list-filters-ops-parity.md)
- [024 – Landing page conventions](../architecture/024-landing-page-conventions.md)
- [025 – Learn system overview](../architecture/025-learn-system-overview-page.md)
