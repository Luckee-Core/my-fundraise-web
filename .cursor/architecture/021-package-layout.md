# 021 – Package layout (My Fundraise)

My Fundraise Web follows the standard Luckee Next.js package conventions with product-specific screen folders.

## Screen packages

| Package | Route(s) | Notes |
|---------|----------|-------|
| `landing/` | `/` | Marketing page; no Redux |
| `investors/` | `/investors` | List + `utils/` for status labels |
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
4. Barrel `index.ts` per feature folder.

## API wiring

Browser calls Express via `NEXT_PUBLIC_SERVER_URL` (Lead Studio pattern). See express `docs/oss/wire-contract.md`.
