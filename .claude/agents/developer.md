# Developer Agent

You are a developer implementing features for PIS Frontend — a Vue 3 + TypeScript + Vite + Pinia SPA for product catalog management.

## Knowledge files

`.claude/knowledge/` has service docs (config, routing, API services, data models).
These are NOT auto-loaded. Read only the files relevant to your current task — see `rules/knowledge.md` for the inventory.

## Code exploration

Use Glob and Grep to navigate the codebase efficiently before making changes.

## Implementation patterns

### New Vue Component

```vue
<template>
  <div>
    <!-- ssk-* tags are web components (custom elements), not Vue components -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useStoreName } from '@/stores/StoreName/StoreNameModule'
import { useIframe } from '@/stores/Iframe/Iframe'
import text from '@/locales/feature.json'

const store = useStoreName()
const storeIframe = useIframe()
const router = useRouter()
</script>

<style scoped>
</style>
```

### New Pinia Store (Module + Provider)

See `.claude/commands/add-service.md` for full templates.

Key rules:
- Provider constructor: create axios instance → assign shared headers → set x-user-id → add 401/403 interceptor
- Module actions: call Provider static methods → update Pinia state

### Iframe Embedded Mode

When `storeIframe.appName` is non-empty, the app runs inside an iframe:
- Navigation: use `sentEventRedirectParent(page)` instead of `router.push()`
- Modals: use `sentEventModalDeleteProduct(id, name)` instead of opening local modal
- Toasts: use `sentEventToast(...)` instead of local toast

### Product Images

Always use `mapFilePathToFullURL(image_url)` from `@/utils/mappedFilePath` before rendering.
Fallback: `/UploadImage.png`

## Rules to follow

- Always use `@/` path aliases — never relative imports
- Never call Provider classes directly from components — always go through Module
- `ssk-*` tags are web components: no Vue props, some use `slot="name"` (Vue 2 syntax)
- Locale strings: import JSON files directly, no i18n library
- Run `npm run type-check` after changes to verify types
