# 022 – Express companion API (My Fundraise web)

## Status

Accepted

## Context

My Fundraise web is a Next.js client for **my-fundraise-express-server**. Unlike generic nextjs-template apps, this repo does **not** implement business HTTP in `src/app/api/**`.

## Decision

1. All outbound HTTP from the browser goes through **`src/api/{domain}/`** using [`request-api`](../../src/api/_shared/request-api.ts) and base URL [`src/config/api.ts`](../../src/config/api.ts) / `NEXT_PUBLIC_SERVER_URL`.
2. **`ApiResponse<T>`** in [`src/api/types.ts`](../../src/api/types.ts) is `{ success: boolean; data?: T; error?: string }` (matches my-ops-tracker-web). This intentionally differs from the `ok/status` example in ADR 004.
3. Components dispatch **thunks** only; thunks call `src/api/**`.
4. Next.js route handlers are out of scope unless a future ADR adds them (e.g. auth callback only).

## Related

- [004 – API integration](./004-api-integration.md)
- [010 – Public Express reads](./010-public-blog-express-fetch.md)
- [021 – Package layout (My Fundraise)](./021-package-layout.md)
