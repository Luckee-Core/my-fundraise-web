# Security Policy

## Supported versions

| Version | Supported |
|---------|-----------|
| 0.1.x   | Yes       |

## Reporting a vulnerability

Email security reports to the maintainers via a [GitHub Security Advisory](https://github.com/Luckee-Core/my-fundraise-web/security/advisories/new) on this repository. Do not open public issues for undisclosed vulnerabilities.

## Scope and threat model

**My Fundraise Web** is a **local-first** Next.js CRM for a single operator running a fundraise pipeline:

- No `NEXT_PUBLIC_*` secrets — Supabase service role and Anthropic keys stay on the Express server only.
- The browser calls Express directly via `NEXT_PUBLIC_SERVER_URL` (Lead Studio pattern — no Next rewrites).
- Entity identity for detail screens lives in Redux (`currentInvestor`, `currentGraphic`, etc.), not in URLs.
- **Graphics TSX preview** executes user- or AI-generated React code in the browser via Babel standalone. Only run previews from sources you trust.

### Production expectations

1. Set `NEXT_PUBLIC_SERVER_URL` to your Express base URL in production.
2. Restrict Express with network isolation and `CORS_ORIGINS` when the API is internet-facing.
3. Do not expose Express to the public internet without reviewing the express-server `SECURITY.md`.

### Out of scope

- Multi-user auth (not in v1)
- Investment advice or securities compliance

## Related

See [my-fundraise-express-server SECURITY.md](https://github.com/Luckee-Core/my-fundraise-express-server/blob/main/SECURITY.md) for API-side threat model.
