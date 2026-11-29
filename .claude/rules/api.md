---
paths:
  - "src/api/**"
---

# `src/api/` — HTTP clients

Read: [004 – API integration](../../.cursor/architecture/004-api-integration.md).

- All outbound HTTP lives here; components never import `src/api` — only thunks do.
- One client folder per domain; typed request/response; never throw raw responses into UI.
- Never put secrets in `NEXT_PUBLIC_*`.
- Browser → **my-fundraise-express-server** only (`NEXT_PUBLIC_SERVER_URL`, `request-api`); `ApiResponse<T>` = `{ success, data?, error? }` ([022](../../.cursor/architecture/022-express-companion-api.md)). No business CRUD in `src/app/api/**`.
