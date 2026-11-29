# 011 – Domain models (`src/model`)

## Status

Accepted

## Context

Persisted table entities are the contract between Express JSON and Redux dumps. They must not live in API clients, packages, or store slices. ADR 005 includes `src/model` in the canonical tree.

## Decision

### 1) Canonical location

Every **table / API entity** lives under **`src/model/{entity}/`** (singular kebab-case). The folder’s **`index.ts`** is the public export surface for row types, status unions, `EMPTY_*` defaults, and create/update param types.

Optional colocated files (e.g. `Customer.ts`) are allowed when a row type is large; re-export from `index.ts`.

```text
src/model/
  index.ts
  shared/                 # cross-entity primitives (timestamps, shared ids)
    index.ts
  order/
    index.ts
  customer/
    Customer.ts           # optional
    index.ts
```

Import through the barrel:

```ts
import type { Order } from '@/model';
```

Tiny greenfield entities may use a single flat `src/model/{entity}.ts` instead of a folder; prefer the folder layout for apps with many related types.

### 2) What belongs here

- Row shapes returned by Express (`id`, timestamps, table columns)
- Status / category unions for those rows
- Empty defaults used by `current*` slices

### 3) What does **not** belong here

| Location | Types |
|----------|--------|
| `src/api/{domain}/client.ts` | HTTP write payloads (`CreateXPayload`, `UpdateXPayload`) |
| `src/packages/{feature}/` | View rows (`OrderTableRow`) |
| `src/store/` | Redux-only UI state (wizard steps) |
| `src/api/types.ts` | Transport (`ApiResponse`) |

### 4) Alignment with Express

Express stores the same entities in `src/model/{entity}/` (companion template ADR 008). Entity folder names and row fields should match.

## Consequences

- New tables: add `src/model/{entity}/index.ts` and export from `src/model/index.ts` **before** dumps, API clients, or packages.
- Do not add `src/data/` to this Next.js app.

## Related

- [005 – File organization](./005-file-organization.md)
- [004 – API integration](./004-api-integration.md)
- [001 – Redux patterns](./001-redux-patterns.md)
