---
paths:
  - "src/packages/**"
  - "src/components/**"
---

# `src/packages/` — feature UI

Read: [002](../../.cursor/architecture/002-component-composition.md), [003 – Styling](../../.cursor/architecture/003-styling-rules.md), [005](../../.cursor/architecture/005-file-organization.md), [006](../../.cursor/architecture/006-constants-utilities.md), [012](../../.cursor/architecture/012-package-form-inputs.md), [016](../../.cursor/architecture/016-interactive-cursor-affordance.md), [017](../../.cursor/architecture/017-floating-menus-and-overflow.md).

- Package entry `index.tsx` with `export const FeatureName`. No root `index.ts` barrel, no `ui/` or `actions/` folders.
- Tables: `{collection}/index.tsx` + `row/index.tsx`. Page actions: `header/buttons/{action}/`. Form fields: `{form}/inputs/{field}/`. Filters: `filters/inputs/{field}/`.
- Modals take **zero props** (open state from builder, data from `current*`).
- Styles object + template literals; no inline `style={{}}`, no CSS modules. `cursor-pointer` on every clickable.
- `useAppSelector((s) => s.slice)` whole slice only; derive with `useMemo`. Dispatch thunks directly.
- Feature-specific formatters live in the package, not `src/utils/{entity}/`. kebab-case files, `type` not `interface`.
- Screen map + utils placement: [021](../../.cursor/architecture/021-package-layout.md). List filters: `filters/` + `listFilterBarStyles` ([023](../../.cursor/architecture/023-list-filters-ops-parity.md)). Inline `style` only per [018](../../.cursor/architecture/018-portal-position-styles.md) / [020](../../.cursor/architecture/020-graphics-tsx-preview.md).
