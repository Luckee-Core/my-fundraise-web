# 023 – List filters (ops parity)

## Status

Accepted

## Context

List search and filter state must match **my-ops-tracker-web** (`listFilterBarStyles`, `src/store/filters/`, package `filters/`).

## Decision

1. **Store:** List filters live in **`src/store/filters/`** (e.g. `investorsFilters`), not on builder slices.
2. **UI:** Use **`listFilterBarStyles`** from `src/components/list-filter-bar-styles.ts` for list filter chrome.
3. **Packages:** `{feature}/filters/index.tsx` and `filters/inputs/{field}/index.tsx` per [012](./012-package-form-inputs.md).
4. **Builders:** Keep modal open flags, busy booleans, and wizard UI on **`src/store/builders/`** only.

## Related

- [001 – Redux patterns](./001-redux-patterns.md)
- [012 – Package form inputs](./012-package-form-inputs.md)
