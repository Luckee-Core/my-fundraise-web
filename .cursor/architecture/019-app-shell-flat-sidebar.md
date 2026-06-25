# 019 — App shell and flat sidebar

## Status

Accepted

## Context

my-fundraise-web needs a consistent dashboard shell with three top-level nav items: **Investors**, **Graphics**, and **Pitch Decks**. Detail screens use static `*-detail-page` routes per ADR 008.

## Decision

### Layout

- `src/components/AppLayout.tsx` — fixed sidebar + scrollable main column
- `src/components/sidebar/` — collapsible nav, `get-sidebar-sections.ts` config
- `src/components/app-shell-breadcrumb-header.tsx` — breadcrumb row (Redux `breadcrumbBuilder`)
- `src/app/(dashboard)/layout.tsx` — wraps product routes in `AppLayout`

### Flat sidebar links

| Label | href | activePathPrefix |
|-------|------|------------------|
| Investors | `/investors` | `/investors`, `/investor-detail-page` |
| Graphics | `/graphics` | `/graphics`, `/graphics-studio` |
| Pitch Decks | `/pitch-decks` | `/pitch-decks` |

Path constants live in `src/config/routes.ts`.

### Breadcrumbs

- `src/store/builders/breadcrumbBuilder.ts` + `useRegisterBreadcrumbTrail` hook
- List pages register a single crumb; detail/studio pages register list → current

## Consequences

- Home `/` redirects or links into `/investors` as default product entry
- Marketing/auth routes stay outside `(dashboard)` if added later

## References

- [008 – Detail page routing](./008-detail-page-routing.md)
- code-your-resume ADR 019 — breadcrumb registration pattern
