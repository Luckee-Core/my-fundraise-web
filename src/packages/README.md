# `src/packages` — Feature modules

**Domain-owned UI** for My Fundraise Web: one folder per screen. Route files under `src/app` import the package barrel only.

## Screen map

| Route | Package |
|-------|---------|
| `/` | `landing/` |
| `/investors` | `investors/` |
| `/investor-detail-page` | `investor-detail-page/` |
| `/graphics` | `graphics/` |
| `/graphics-studio` | `graphics-studio/` |
| `/pitch-decks` | `pitch-decks/` |
| `/pitch-deck-detail-page` | `pitch-decks/detail/` |
| `/business-context-page` | `business-context/` |
| `/docs/api` | `api-docs/` |

## Layout (typical)

```text
src/packages/<feature>/
  index.tsx           # Main component — export const FeaturePage = …
  index.ts            # Barrel re-exports public API (ADR 005)
  <sub-component>/    # One component per folder when split
    index.tsx
```

Table-specific formatters live under the feature package (e.g. `investors/utils/`), not `src/utils/investors/`.

## Redux and API

| Concern | Location |
|---------|----------|
| Slices, builders, dumps | `src/store/` |
| Thunks | `src/store/thunks/` |
| HTTP clients | `src/api/{domain}/` |
| Domain types | `src/model/` |

Packages dispatch thunks via `useAppDispatch` / `useAppSelector` from `@/store`. **Do not** add `store/` or `api/` inside packages.

`useAppSelector` must read whole slices only; derive with `useMemo` in the component (ADR 001).

## Related

- [021 – Package layout (My Fundraise)](../../.cursor/architecture/021-package-layout.md)
- [019 – App shell sidebar](../../.cursor/architecture/019-app-shell-sidebar.md)
- [020 – Graphics TSX preview](../../.cursor/architecture/020-graphics-tsx-preview.md)
