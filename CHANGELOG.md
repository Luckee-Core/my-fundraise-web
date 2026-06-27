# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] - 2026-06-27

### Added

- MIT license, CONTRIBUTING.md, SECURITY.md
- GitHub Actions CI (`npm run lint`, `npm run build`)
- Marketing landing page at `/`
- `/docs/api` reference page
- Lead Studio API config (`NEXT_PUBLIC_SERVER_URL`)
- `src/packages/README.md` and ADR 021 package layout

### Changed

- `src/packages/` ADR compliance: barrels, table-specific utils moved from `src/utils/`
- Root layout metadata and design tokens for landing

### Security

- Documented local-first threat model; no `NEXT_PUBLIC_*` secrets
