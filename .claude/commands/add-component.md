# Add a New Component

Scaffold a reusable Vue 3 component.

## Arguments
- `$ARGUMENTS` — component path relative to `src/components/` (e.g., `modals/ConfirmDelete`, `products/ProductCard`)

## Steps
1. Parse the component path from `$ARGUMENTS`
2. Create `src/components/<path>.vue` with `<script setup lang="ts">` block
3. Use `ssk-*` web components where applicable (they are custom elements, not Vue components)
4. Add `<style scoped>` block for component-specific styles
5. Use `@/` path aliases for all imports
6. Import locale strings from `@/locales/<feature>.json` if user-facing text is needed
