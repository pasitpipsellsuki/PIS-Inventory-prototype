# Routing

## Router

Uses **Vue Router 4** with `createWebHistory`. Routes defined in `src/router/routes.ts`, router created in `src/router/index.ts`.

## Route Table

| Path | Name | View | Auth |
|------|------|------|------|
| `/` | `home` | `ListProduct.vue` | required |
| `/product-list` | `product-list` | `ListProduct.vue` | required |
| `/select-product-type` | `select-product-type` | `SelectProductType.vue` | required |
| `/add-product-type/:type?` | `add-product` | `AddProduct.vue` | required |
| `/edit-product/:id?` | `edit-product` | `EditProduct.vue` | required |
| `/session-expired` | `session-expired` | `SessionExpired.vue` | none |
| `/:pathMatch(.*)*` | `page-not-found` | `PageNotFound.vue` | none |

## Route Guard (`src/router/routeGuard.ts`)

Runs `beforeResolve` on every navigation. Extracts iframe query params from the URL and stores them in the Iframe Pinia store:

| Query Param | Store Action | Purpose |
|-------------|-------------|---------|
| `app_name` | `SET_APP_NAME` | Enables iframe/embedded mode |
| `ref_id` | `SET_REF_ID` | Required for all API calls |
| `page_add_product` | `SET_PAGE_ADD_PRODUCT` | Parent page to redirect when adding |
| `page_my_product` | `SET_PAGE_MY_PRODUCT` | Parent page to redirect to product list |

## Navigation

- **In-app**: `useRouter()` + `router.push({ name: 'route-name', params, query })`
- **Embedded mode navigation**: Call `sentEventRedirectParent(page)` to delegate to parent app instead of pushing route
- **401/403**: All Provider interceptors call `router.push({ path: '/session-expired', query: { ref_id } })`

## Adding New Routes

1. Create view component in `src/views/`
2. Add route object to `src/router/routes.ts`
3. If the route requires auth, add `meta: { requireAuth: true }`
