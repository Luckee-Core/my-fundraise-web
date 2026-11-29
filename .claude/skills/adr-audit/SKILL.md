---
name: adr-audit
description: Audit this my-fundraise-web repo for compliance with its .cursor/architecture ADRs and AGENTS.md rules. Read-only; produces a findings report with file:line citations. Use when asked to audit, check conventions, or verify ADR compliance.
---

# ADR audit — my-fundraise-web

Read-only. Never edit code or ADRs while auditing; the working tree (including uncommitted changes) is in scope.

## Steps

1. Read `.cursor/architecture/README.md` and `.cursor/rules/AGENTS.md`. Note which ADRs are product-specific.
2. Baseline: `git status --porcelain | wc -l` (if git), then `npm run build` and `npm run lint`. Record failures as `build` findings.
3. For every ADR, run its probes (grep/find/ls), then **open every hit** to confirm it before reporting.
4. Check the README and `.env.example` against the code (env vars actually read, ports, routes).
5. Write the report to `../audit/YYYY-MM-DD-my-fundraise-web.md` if `../audit/` exists, otherwise print it in chat (do not add files to the repo).

## Detailed probes

If `../ADR_AUDIT_PLAN.md` exists (My Fundraise workspace), use its **web** rows as the probe list. They supersede the core list below.

## Core checks (template ADRs)

- **001** no selectors / `createSelector`; `useAppSelector((s) => s.slice)` only; manual thunks; save thunks take no args.
- **002/005** thin `page.tsx` importing one package entry; package entry `index.tsx` + `export const`; no `ui/` or `actions/` folders; kebab-case files.
- **003** styles object; no inline `style={{}}` except ADR-listed exceptions.
- **004** `fetch` only in `src/api/**`; components never import `src/api`.
- **006** no `src/utils/{entity}/`.
- **008** no `[id]` routes; no `useParams`/`useSearchParams` for ids.
- **011** entity types only in `src/model/{entity}/index.ts`.
- **012** zero-prop modals; `inputs/{field}/`; tables `{collection}/row/`.
- **016** `cursor-pointer` on clickables. **017** floating menus own their styles.
- No secrets in `NEXT_PUBLIC_*`; `type` not `interface`.

## Product checks (My Fundraise web)

- **018/020** inline `style` only for `--floating-menu-*` vars and `graphics-studio/builder-column/index.tsx`.
- **019** sidebar links and `src/config/routes.ts` match the ADR. **021** `src/packages/*` matches the package table.
- **022** HTTP only via `src/api/**` → express; `ApiResponse` = `{ success, data?, error? }`; no business `src/app/api/**/route.ts`.
- **023** list filter state in `src/store/filters/`; `listFilterBarStyles` used by `*/filters/index.tsx`.

## Report format

```markdown
# ADR audit — <repo> — YYYY-MM-DD
## Summary (counts by severity, build/lint status)
| ADR | file:line | severity | finding | suggested fix |
## ADR is wrong, not the code (proposed amendments)
## Fix plan (PR-sized batches: build → violations → drift → docs)
```

Severity: **violation** (breaks MUST/NEVER) · **drift** (legacy allowed to migrate incrementally) · **doc-only** · **build**.
