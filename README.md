# My Fundraise Web

Fundraise CRM dashboard: **Investors**, **Graphics** (TSX studio + PNG export), and **Pitch Decks** (slide studio + AI coach).

Open-source pair with [my-fundraise-express-server](https://github.com/Luckee-Core/my-fundraise-express-server). Governance: [mentorai-server `data/open-source/`](https://github.com/Luckee-Core/mentorai-server/tree/main/data/open-source).

## TL;DR

```bash
# Terminal 1 — Express (port 3019)
git clone https://github.com/Luckee-Core/my-fundraise-express-server.git
cd my-fundraise-express-server && npm install
cp .env.example .env   # SUPABASE_* + ANTHROPIC_*
# Apply docs/sql/001 → 011 in Supabase (see express README)
npm run dev

# Terminal 2 — Web (port 3018)
git clone https://github.com/Luckee-Core/my-fundraise-web.git
cd my-fundraise-web && npm install
cp .env.example .env.local
# NEXT_PUBLIC_SERVER_URL=http://localhost:3019
npm run dev
```

Open [http://localhost:3018](http://localhost:3018) for the landing page; **`/investors`** for the CRM.

## Environment

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SERVER_URL` | Express API base URL (primary — default dev `http://localhost:3019`) |
| `NEXT_PUBLIC_API_URL` | Legacy fallback for Express URL in production if `SERVER_URL` unset |
| `NEXT_PUBLIC_DEV_USER_ID` | Dev user id for AI extract / pitch deck slide studio |

**Never** put Supabase service role or Anthropic keys in `NEXT_PUBLIC_*`.

## Routes

| Path | Feature |
|------|---------|
| `/` | Marketing landing (Luckee app template, ADR 024) |
| `/learn` | System overview — architecture, trust, setup (ADR 025) |
| `/investors` | Investor list |
| `/investor-detail-page` | Investor detail (static route; id in Redux `currentInvestor`) |
| `/investor-discovery` | Investor discovery runs (Google via Apify → crawl → AI extract → fit score) |
| `/investor-discovery-run-detail-page` | Run progress + candidates (static route; run in Redux `currentInvestorDiscoveryRun`) |
| `/graphics` | Graphics list |
| `/graphics-studio` | TSX editor + live preview |
| `/pitch-decks` | Pitch deck list |
| `/pitch-deck-detail-page` | Pitch deck studio |
| `/business-context-page` | Business context facts |
| `/docs/api` | API reference (fetches Express catalog) |

Internal demo route `/deck-e-live-review-page` is not linked from the landing page.

## Threat model

- **Local-first v1** — no built-in auth; Express is open to anyone who can reach it.
- Browser calls Express **directly** via `NEXT_PUBLIC_SERVER_URL` (Lead Studio pattern).
- **Graphics TSX preview** runs user/AI-generated React in the browser — only preview code you trust.
- See [SECURITY.md](./SECURITY.md) and the [express SECURITY.md](https://github.com/Luckee-Core/my-fundraise-express-server/blob/main/SECURITY.md).

## Wire contract

[my-fundraise-express-server/docs/oss/wire-contract.md](https://github.com/Luckee-Core/my-fundraise-express-server/blob/main/docs/oss/wire-contract.md)

## Architecture

Follow **`.cursor/rules/AGENTS.md`** and **`.cursor/architecture/`**.

Pair with **my-fundraise-express-server** — apply `docs/sql/` migrations in Supabase before using CRUD.
