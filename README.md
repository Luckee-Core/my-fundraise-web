# my-fundraise-web

Fundraise CRM dashboard: **Investors**, **Graphics** (TSX studio + PNG export), and **Pitch Decks** (slide studio).

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/investors`.

## Environment

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_API_URL` | my-fundraise-express-server base URL (default `http://localhost:3009`) |
| `NEXT_PUBLIC_DEV_USER_ID` | Dev user id for AI extract / pitch deck slide studio |

## Routes

| Path | Feature |
|------|---------|
| `/investors` | Investor list |
| `/investor-detail-page` | Investor detail (static route; id in Redux `currentInvestor`) |
| `/graphics` | Graphics list |
| `/graphics-studio` | TSX editor + live preview |
| `/pitch-decks` | Pitch deck studio |

## Architecture

Follow **`.cursor/rules/AGENTS.md`** and **`.cursor/architecture/`**.

Pair with **my-fundraise-express-server** — apply `docs/sql/` migrations in Supabase before using CRUD.
