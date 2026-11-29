# 018 – Portaled menu position (dynamic CSS variables)

## Status

Accepted (extension to [003 – Styling rules](./003-styling-rules.md); pattern shared with my-ops-tracker-web)

## Context

[017 – Floating menus](./017-floating-menus-and-overflow.md) requires `position: fixed` with `top` / `left` from `getBoundingClientRect()` for table and row menus. Those values are not known at compile time, and [003](./003-styling-rules.md) forbids inline `style={{}}`.

## Decision

Portaled menu panels may set **only** these custom properties via React `style`:

- `--floating-menu-top`
- `--floating-menu-left`

Panel `styles` use `top: var(--floating-menu-top); left: var(--floating-menu-left);` in the `styles` object. No other inline layout properties on menu panels.

Other runtime-only values (e.g. a per-entity accent color) may use a single named custom property the same way (`--entry-accent-color`). The only other inline-`style` exception in this repo is the graphics preview scale in [020](./020-graphics-tsx-preview.md).

## Related

- [003 – Styling rules](./003-styling-rules.md)
- [017 – Floating menus and overflow](./017-floating-menus-and-overflow.md)
- [020 – Graphics TSX preview](./020-graphics-tsx-preview.md)
