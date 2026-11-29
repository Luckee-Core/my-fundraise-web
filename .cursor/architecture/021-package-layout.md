# 021 – Package layout (My Fundraise)

My Fundraise Web follows the standard Luckee Next.js package conventions with product-specific screen folders.

## Screen packages

| Package | Route(s) | Notes |
|---------|----------|-------|
| `landing/` | `/` | Marketing page (hero, features, how it works, open source); no Redux; Luckee app template ([024](./024-landing-page-conventions.md)) |
| `investor-discovery/` | `/investor-discovery` | Discovery runs list + start-run modal (express `/api/investor-discovery`) |
| `investor-discovery-run-detail-page/` | `/investor-discovery-run-detail-page` | Run progress (polls while active), candidates with evidence, accept/reject, stage re-runs |
| `learn/` | `/learn` | Static system overview; no Redux, no backend ([025](./025-learn-system-overview-page.md)) |
| `investors/` | `/investors` | List + `filters/` + `utils/`; search via `investorsFilters` ([023](./023-list-filters-ops-parity.md)) |
| `investor-detail-page/` | `/investor-detail-page` | Static detail; reads `currentInvestor` |
| `graphics/` | `/graphics` | List |
| `graphics-studio/` | `/graphics-studio` | TSX editor + preview (ADR 020) |
| `pitch-decks/` | `/pitch-decks`, detail | Studio + `utils/` for intro deck helpers |
| `business-context/` | `/business-context-page` | Facts editor |
| `api-docs/` | `/docs/api` | Fetches Express catalog |

## Rules

1. Route files in `src/app/` import one package export only.
2. Table-specific formatters belong in `src/packages/{feature}/utils/`, not `src/utils/{table}/`.
3. Generic utilities only in `src/utils/{capability}/` (date, string, navigation).
4. Package entry is `index.tsx` (`export const FeatureName`); optional `index.ts` barrels only inside subfolders per [005](./005-file-organization.md) §4.

## API wiring

Browser calls Express via `NEXT_PUBLIC_SERVER_URL` (Lead Studio pattern). See express `docs/oss/wire-contract.md`.
