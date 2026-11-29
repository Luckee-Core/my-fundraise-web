# my-fundraise-web

Next.js dashboard for My Fundraise (port **3018**): Investors, Graphics (TSX studio + PNG export), Pitch Decks (slide studio + AI coach), Business Context, API docs.

- Dev: `npm run dev` · Build: `npm run build` · Lint: `npm run lint`
- Browser calls **my-fundraise-express-server** directly via `NEXT_PUBLIC_SERVER_URL` (default `http://localhost:3019`) through `src/api/**` only (ADR 022). Never put service-role, Anthropic, or storage secrets in `NEXT_PUBLIC_*`.
- Graphics preview runs operator TSX in a sandboxed `srcDoc` iframe (ADR 020); treat it as trusted-operator input only.
- Before any feature, read `.cursor/architecture/README.md` (template 001–017 + product 018–025). Path-scoped reminders load from `.claude/rules/`.
- Cross-repo map: `../CLAUDE.md`. `/adr-audit` checks this repo against its ADRs.

## Agent rules (single source of truth, shared with Cursor)

@.cursor/rules/AGENTS.md
