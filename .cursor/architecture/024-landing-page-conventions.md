# 024 – Landing page conventions (Luckee app family)

## Status

Accepted

## Context

My Fundraise is one of several open-source Luckee apps (qr-code-generator-web, my-vercel-analytics-web, innertube-web, mac-manager-web, my-gmail-manager-web, make-it-sound-like-me-web). Their marketing landings share one template: tokens, brand mark, icons, nav, numbered sections, dark final CTA, footer. Keeping My Fundraise on the same template makes the family read as one product line and lets fixes be copied between repos.

## Decision

### Tokens (`src/app/globals.css`)

- Luckee orange: `--primary #ff7c1e`, `--primary-hover #e66b10`, `--foreground #171717`, `--muted #f4f4f5`, `--muted-foreground #71717a`, `--border #e4e4e7`, `--secondary #fff4eb`.
- Utility classes: `.kicker` (mono, uppercase, orange), `.section-label` (mono, uppercase, muted), `.grid-overlay`, `.grid-overlay-dark`.
- Fonts: Geist + Geist Mono via `next/font/google`.
- **Orange is for the landing page and `/learn` only.** Dashboard routes keep their gray styling and must not use `bg-primary` / `text-primary` (same rule as innertube ADR 038, mac-manager ADR 015).

### Brand

- `src/components/brand-logo/` — Luckee lightning SVG (`currentColor`), identical across the family.
- `src/app/icon.svg` + `apple-icon.svg` — byte-identical to sibling apps; registered in `layout.tsx` `metadata.icons`.
- `LandingBrandMark` — logo + product name + "A Luckee app".

### Package (`src/packages/landing/`)

| Piece | Rule |
|-------|------|
| Composer | `MarketingLanding`: `LandingNav`, `<main>` sections, `LandingFooter` |
| Copy | All strings in `content/landing-content.ts` as `UPPER_SNAKE` `as const`; headings split into plain + `_ACCENT` (accent renders `text-primary`) |
| Sections | `<section id>` with `LandingSectionLabel number="0N"`; container `mx-auto max-w-7xl px-5 sm:px-8`; `py-20 md:py-28`; alternate `bg-secondary` bands |
| Nav | Sticky `h-14` blur header; anchors + **Learn** + **GitHub ↗**; CTAs "Clone & self-host" (secondary) and "Open dashboard" (primary); lucide `Menu`/`X` mobile toggle |
| Buttons / cards | `rounded-full` buttons; cards `rounded-xl border border-border bg-card p-6`, hover `border-primary/40`; no shadows |
| Final CTA | `bg-foreground text-background` + `grid-overlay-dark`, kicker, accent heading, primary + ghost buttons |
| Footer | Brand mark + tagline, Product / Learn columns, "Luckee" wordmark → luckeeapp.com |

Section order: Hero → 01 Features (three one-line cards + investors mock) → 02 How it works (three one-line steps, link to `/learn#setup`) → 03 Open source (repo cards) → Final CTA. No FAQ — trust and setup detail lives on `/learn`.

### Copy rule (match luckee-marketing)

- Headline ≤ 8 words; sub ≤ 20 words; section headings one short line; one sentence per block.
- No implementation detail on the landing page (libraries, ports, env vars, Redux, routes) — put it on `/learn`.
- No bullet lists that restate the hero. Target ~120 words of visible prose for the whole page.

### Metadata

`src/app/page.tsx` exports `title`, `description`, `openGraph`. `layout.tsx` sets defaults, `openGraph.siteName`, and `icons`.

## Consequences

- When a sibling app changes a shared piece (nav, footer, tokens), copy the change here.
- Unpublished repos render as non-linked cards ("Publishing soon") until their GitHub URL env var is set.

## Related

- [003 – Styling rules](./003-styling-rules.md)
- [021 – Package layout](./021-package-layout.md)
- [025 – Learn system overview page](./025-learn-system-overview-page.md)
