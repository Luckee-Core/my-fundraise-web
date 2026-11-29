# 014 – Stripe Checkout return

## Status

Accepted

## Context

Hosted Stripe Checkout redirects the browser off-site, then back with `session_id` substituted into `success_url`. ADR 008 forbids query params as entity identity on detail pages. Checkout return is not a detail page: the query value is Stripe’s session id, not a table row id.

## Decision

### 1) Start checkout

`startCreditCheckoutThunk()` takes no arguments ([012](./012-package-form-inputs.md)). It calls `src/api/{domain}/client.ts`, which returns `{ url, purchaseId }`. On 200 the thunk sets `window.location` to `url` (side effect belongs in the thunk, [001](./001-redux-patterns.md)). Components dispatch the thunk; they never call the API ([004](./004-api-integration.md)).

Checkout loading flags live on a **builder** of primitives (`sessionId`, `startStatus`, `completeStatus`, `error`). Do not store a purchase entity in `current*` unless the app dumps that table. Do not mix checkout status into an unrelated builder.

### 2) Return route

Use a static path `CHECKOUT_RETURN_PATH = "/checkout-return"` under the signed-in layout so the existing session still authorizes CMS calls ([013](./013-browser-supabase-auth.md) when the app uses browser Supabase auth).

- `src/app/(app)/checkout-return/page.tsx` is a thin default export ([002](./002-component-composition.md)).
- `src/packages/checkout-return/index.tsx` is the named package. Styles object after the component ([003](./003-styling-rules.md)).
- `useSearchParams` is allowed **only** to copy `session_id` into the builder, then dispatch `completeCreditCheckoutThunk()` with no args. Do not use `useSearchParams` as entity identity on `{entity}-detail-page` routes ([008](./008-detail-page-routing.md)).

`completeCreditCheckoutThunk()` reads `getState().checkoutBuilder.sessionId`. Empty id → 400, no API. On paid, write the account summary into the account builder.

### 3) Models

Checkout `{ url, purchaseId }` is a transport DTO in `src/api/{domain}/client.ts`. Do not add a purchase table type to `src/model` unless the app dumps that table ([011](./011-domain-models.md)).

### 4) Chrome

Map `/checkout-return` in breadcrumb resolution to an existing nav item (usually Dashboard). Do not add a sidebar link.

## Related

- [001 – Redux patterns](./001-redux-patterns.md)
- [008 – Detail page routing](./008-detail-page-routing.md)
- [012 – Package form inputs](./012-package-form-inputs.md)
