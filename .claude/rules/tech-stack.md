# Tech Stack & File Organization

## Framework & Build

| Technology | Version | Purpose |
|-----------|---------|---------|
| Vue | 3.x | UI framework (Composition API + `<script setup>`) |
| Vite | 5.x | Build tool and dev server |
| TypeScript | 5.x | Type system |
| npm | — | Package manager |
| Vue Router | 4.x | Client-side routing |
| Pinia | 2.x | State management |
| axios | 1.x | HTTP client |
| Vitest | — | Unit testing |

## UI Component Library

- `@sellsuki-org/sellsuki-components` — Sellsuki design system (web components)
- Tags starting with `ssk-` are registered as custom elements (not Vue components)
- Vite config: `isCustomElement: (tag) => tag.startsWith('ssk-')`
- Some components use Vue 2-style `slot="name"` syntax (e.g. `ssk-dynamic-table`)

## Path Alias

```
@  →  src/
```

Always use `@/` for imports — never use relative paths like `../../`.

## File Organization

### Views (`src/views/`)
- Route-level components: `ListProduct.vue`, `AddProduct.vue`, `EditProduct.vue`, `SelectProductType.vue`, `SessionExpired.vue`, `PageNotFound.vue`

### Components (`src/components/`)
- `products/` — product-specific components (ProductList/, ProductAdd/, ProductEdit/)
- `modals/` — dialog components
- `toast/` — toast notification components
- `basecomponents/` — shared UI primitives

### Stores (`src/stores/`)
- Most API domains: `*Module.ts` (Pinia store) + `*Provider.ts` (axios singleton)
- Domains: `ProductList`, `AddProduct`, `EditProduct`, `FileService`, `Identity`, `Iframe`, `Toast`, `roleAndPermission`, `ProductVariants`
- **Provider-only** (no Module): `FileService`, `Identity` — called directly from other Modules
- **Module-only** (no Provider): `Iframe`, `Toast`, `ProductVariants` — no direct API calls

### Entity (`src/entity/`)
- `Type/` — TypeScript type aliases (Product, Variant, etc.)
- `Interface/` — TypeScript interfaces (Pinia store state shapes)
- `event/` — postMessage event definitions, publisher, receiver

### Utils (`src/utils/`)
- `constants.ts` — all env vars as named exports
- `productTable.ts` — formatting helpers (date, price, etc.)
- `mappedFilePath.ts` — `mapFilePathToFullURL()` for CDN image URLs
- `generateRandomProductCode.ts` — SKU generation
- `defaultValue.ts` — default state values for stores
- `convertValue.ts` — value conversion helpers
- `basicHelper.ts` — general-purpose helpers
- `common.ts` — shared utility functions
- `manipulationDom.ts` — DOM manipulation helpers
- `queryStringProductList.ts` — query string handling for product list
- `ClickOutsideDirective.ts` — Vue custom directive for click-outside detection
- `customStyleSSK/` — helpers for styling ssk-* web components
- `GoogleTagManager/` — GTM script loader and datalayer push helpers
- `CreateVaraintItems/` — variant combination generators (sub-variant matrix)
- `IFrameEvent/` — postMessage payload validation and whitelist checking
- `ProductAssets/` — product asset helpers (e.g. random number generation)
- `ValidationRules/Product/` — per-field validation rule functions (price, SKU, barcode, etc.)

### Types (`src/types/`)
- `dataLayerEvent.ts` — GTM datalayer event interface
- `gtmConfig.ts` — GTM config type
- `global.d.ts` — global TypeScript declarations

### Composables (`src/composable/`)
- `theme.ts` — theme management (receives `pis.theme.update` iframe events, applies SSK theme attribute)
- `updateProductVariantImage.ts` — helper to clear variant image references

### Plugins (`src/plugins/`)
- `filters/date.ts` — date formatting functions (moment + luxon)
- `filters/text.ts` — text formatting functions

### Locales (`src/locales/`)
- JSON files imported directly as modules (no i18n library)
- One file per view/feature (e.g. `product-table-list.json`)

## Vue Component Structure

```vue
<template>
  <!-- HTML -->
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useStoreName } from '@/stores/StoreName/StoreNameModule'

const store = useStoreName()
const router = useRouter()
</script>

<style scoped>
/* scoped CSS */
</style>
```

## Testing

- Unit tests: Vitest (`npm run test:unit`)
- Type checking: `npm run type-check` (vue-tsc --noEmit)
