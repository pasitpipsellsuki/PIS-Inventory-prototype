# PIS Frontend

Product Information System (PIS) frontend — a Vue 3 SPA for managing products, variants, and services. Designed to run standalone or embedded as an iframe inside a parent app (Sellercenter).

## Quick Start

```bash
npm install
npm run dev              # Start Vite dev server (localhost:5173)
npm run build:dev        # Build for development
npm run build:staging    # Build for staging
npm run build:production # Build for production
npm run type-check       # TypeScript check (no emit)
npm run lint             # ESLint with auto-fix
npm run test:unit        # Run unit tests (Vitest)
```

## Architecture Overview

| Layer | Location | Purpose |
|-------|----------|---------|
| Views | `src/views/` | Route-level Vue components |
| Components | `src/components/` | Reusable UI (products, modals, toast) |
| Stores | `src/stores/` | Pinia stores — Module + Provider pattern |
| Router | `src/router/` | Vue Router + route guard |
| Entity | `src/entity/` | TypeScript types/interfaces + event definitions |
| Utils | `src/utils/` | Constants, formatters, helpers |
| Locales | `src/locales/` | Thai/EN translations (JSON, imported directly) |

## Key Conventions

- **Vue 3** with Composition API (`<script setup lang="ts">`)
- **Pinia** for state management — dual-file pattern per feature (Module + Provider)
- **Path alias**: `@` → `src/`
- **UI components**: `@sellsuki-org/sellsuki-components` web components (`<ssk-*>`) — registered as custom elements
- **i18n**: JSON files in `src/locales/` imported directly as modules (no i18n library)
- **Auth**: `refId` query param passed to all API calls; 401/403 → redirect to `/session-expired`
- **Iframe mode**: Detected via `app_name` query param; navigation/modals delegated to parent via `postMessage`

## Rules & Knowledge

Read all files in `.claude/rules/` and `.claude/knowledge/` before any task. Rules define *how* to code; knowledge defines *what* the service is.

## Commands

| Command | Purpose |
|---------|---------|
| `dev` | Start Vite dev server |
| `build` | Type-check + Vite build |
| `add-component` | Scaffold a new Vue component |
| `add-page` | Scaffold a new view + route |
| `add-service` | Scaffold Module + Provider for new API domain |

## Skills

| Skill | Purpose |
|-------|---------|
| `implement` | Architect-driven feature implementation |
| `scaffold-feature` | Full feature scaffold (entity -> store -> view -> route) |
| `review` | Post-implementation review cycle |
| `debug-api` | Debug API integration issues |
