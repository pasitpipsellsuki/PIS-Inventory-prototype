# API Services

All API calls go through **Provider singletons** (`src/stores/*/`). Each provider extends `HttpRequest` (`src/stores/http_request.ts`).

## Module/Provider Pattern

Most API domains have two files (exceptions: `FileService` and `Identity` are Provider-only):

| File | Purpose |
|------|---------|
| `*Module.ts` | Pinia store — state, actions that call Provider and update state |
| `*Provider.ts` | Singleton class — owns axios instance, makes HTTP calls |

Provider constructor always:
1. Creates `axios.create({ baseURL, timeout })`
2. Assigns shared headers via `this.axios.defaults.headers = HttpRequest.getInstanceHeaders()`
3. Adds response interceptor: 401/403 → redirect to `/session-expired`

---

## Product API (`src/stores/ProductList/ProductListProvider.ts`)

Base: `VITE_APP_BASE_API_URL`

| Method | Path | Function |
|--------|------|---------|
| GET | `/products` | `getProducts(queryParams)` |
| GET | `/products/{id}` | `getProductById(id)` |
| DELETE | `/products/delete/{id}/refID/{refId}` | `deleteProductById(id, refId)` |

Query params for list: `offset`, `limit`, `sort_dir`, `sort_by`, `keyword`, `type`, `ref_id`

---

## Add Product API (`src/stores/AddProduct/AddProductProvider.ts`)

Base: `VITE_APP_BASE_API_URL`

Handles product creation including variants.

---

## Edit Product API (`src/stores/EditProduct/EditProductProvider.ts`)

Base: `VITE_APP_BASE_API_URL`

Handles fetching and updating existing products.

---

## File Service API (`src/stores/FileService/FileServiceProvider.ts`)

Base: `VITE_APP_BASE_API_URL` (same backend — upload endpoint is `/upload_file`)

Handles image uploads with progress tracking. Progress reported via callback to the calling Module (AddProduct / EditProduct). Has no Module file of its own — called directly from other Modules.

---

## Session / Identity API (`src/stores/Identity/IdentityProvider.ts`)

Base: `VITE_APP_BASE_API_URL`

Has no Module file — `IdentityProvider.checkSession(refId)` is called directly from app init code.

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/session?ref_id={refId}` | Validate session |

---

## Permissions API (`src/stores/roleAndPermission/PermissionProvider.ts`)

Base: `VITE_APP_BASE_API_URL`

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/permissions?ref_id={refId}` | Returns array of allowed actions: `view`, `create`, `update`, `delete` |

---

## HttpRequest Base (`src/stores/http_request.ts`)

- Shared axios singleton at module level
- `setHeader(field, value)` — sets on shared instance (affects all Providers via shared headers object)
- `getInstanceHeaders()` — static, returns shared headers reference
- The base `axiosInstance` has a response interceptor that strips the `.data` wrapper — applies only when using the base class methods (`fetch`, `create`, etc.), **not** the Provider's own `this.axios`. Providers access `.data` explicitly on responses.
