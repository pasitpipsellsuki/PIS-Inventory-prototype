# Add a New Page

Scaffold a new route view with associated files.

## Arguments
- `$ARGUMENTS` — view name in PascalCase (e.g., `ProductDetail`, `SelectVariant`)

## Steps
1. Parse the view name from `$ARGUMENTS`
2. Create the view component at `src/views/<ViewName>.vue` with `<script setup lang="ts">`
3. Add the route to `src/router/routes.ts`:
   ```typescript
   {
     path: '/your-path',
     name: 'route-name',
     component: () => import('@/views/<ViewName>.vue'),
     meta: { header: 'ViewName', requireAuth: true }
   }
   ```
4. If the view needs API data, create/update the relevant Module + Provider in `src/stores/<Domain>/`
5. If new entity types are needed, add to `src/entity/Type/` or `src/entity/Interface/`

## Template
```vue
<template>
  <div>
    <!-- Content -->
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useIframe } from '@/stores/Iframe/Iframe'

const router = useRouter()
const storeIframe = useIframe()
</script>

<style scoped>
</style>
```
