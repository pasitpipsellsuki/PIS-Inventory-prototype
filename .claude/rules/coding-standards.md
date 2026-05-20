# Coding Standards

## TypeScript

- `<script setup lang="ts">` in all `.vue` files
- Use `type` imports for type-only imports: `import type { Foo } from '...'`
- Prefer `type` aliases for union/intersection types, `interface` for object shapes used in Pinia state

## Vue 3

- Composition API with `<script setup>` — never Options API
- Props via `defineProps<{ propName: Type }>()`
- Emits via `defineEmits<{ (e: 'event', arg: Type): void }>()`
- Reactive state: `ref()` for primitives, `reactive()` for objects
- Computed: `computed(() => ...)`
- Watchers: `watch()` or `watchEffect()`
- Lifecycle: `onMounted()`, `onBeforeUnmount()` from `vue`

## Imports

- Always use `@/` path alias — never relative paths like `../../`
- Group: Vue imports → router/store → components → types → utils/locales

## Pinia Stores

- Access stores inside components with `const store = useStoreName()`
- Never access Provider classes directly from components — always go through Module
- Store actions handle API calls + state updates together

## Locales (i18n)

- Import JSON locale files directly: `import text from '@/locales/feature.json'`
- Use as: `text.KeyName` in template
- No i18n library — just typed JSON objects

## `ssk-*` Web Components

- These are custom elements, not Vue components — no IntelliSense for props
- Some use Vue 2-style slot syntax: `slot="headers"` (not `v-slot`)
- Style overrides via CSS custom properties or scoped CSS targeting the element tag

## Image URLs

- Product images are stored as relative paths in `image_url`
- Always call `mapFilePathToFullURL(path)` from `@/utils/mappedFilePath` before rendering
- Fallback to `/UploadImage.png` when `image_url` is empty

## Comments

- No comments for obvious code
- Only add comments for non-obvious constraints, workarounds, or hidden invariants

## File Naming

- Components: `PascalCase.vue`
- Stores (Module/Provider): `PascalCaseModule.ts` / `PascalCaseProvider.ts`
- Utils: `camelCase.ts`
- Types/Interfaces: `PascalCase.ts`
