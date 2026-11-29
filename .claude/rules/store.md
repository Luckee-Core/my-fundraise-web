---
paths:
  - "src/store/**"
---

# `src/store/` — Redux

Read: [001 – Redux patterns](../../.cursor/architecture/001-redux-patterns.md), [012 – Package form inputs](../../.cursor/architecture/012-package-form-inputs.md).

- Flat layers: `dumps/`, `current/`, `builders/`, `config/`. **Zero selectors** (no `createSelector`, no `selectors.ts`).
- Manual thunks `AppThunk<Promise<200 | 400 | 500>>`; no `createAsyncThunk`. Thunks call `src/api/**`.
- Form save thunks take **no arguments** — read `getState().current*`; save status/error on the builder.
- No view-models or joined rows in Redux.
- List filter state lives in `src/store/filters/` (e.g. `investorsFilters`), not on builders ([023](../../.cursor/architecture/023-list-filters-ops-parity.md)).
