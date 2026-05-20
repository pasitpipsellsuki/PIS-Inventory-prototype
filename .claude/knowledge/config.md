# Configuration & Environment

## Environment Variables

All environment variables use the `VITE_` prefix (Vite requirement for client-side access).
Accessed in code via `import.meta.env.VITE_*` and exported from `src/utils/constants.ts`.

### API URLs

| Variable | Purpose |
|----------|---------|
| `VITE_APP_BASE_API_URL` | PIS backend API base URL |
| `VITE_APP_FILE_SERVICE_API_URL` | File upload/image service URL (defined in constants but `FileServiceProvider` currently uses `BASE_API_URL`) |

### Auth & Identity

| Variable | Purpose |
|----------|---------|
| _(none currently)_ | refId is provided via `?ref_id=` query param at runtime — no env default |

### App Config

| Variable | Purpose |
|----------|---------|
| `VITE_APP_HTTP_REQUEST_TIMEOUT` | Axios timeout in ms (default: 5000) |
| `VITE_APP_WHITE_LIST_URL` | Comma-separated allowed parent origins for postMessage |
| `VITE_CLOUD_FRONT_URL` | CDN base URL for product images |
| `VITE_ENV` | Environment name (`development` / `staging` / `production`) |

### Google Tag Manager

| Variable | Purpose |
|----------|---------|
| `VITE_GTM_ID` | GTM container ID |
| `VITE_GTM_AUTH` | GTM environment auth |
| `VITE_GTM_PREVIEW` | GTM preview environment |
| `VITE_GTM_COOKIES_WIN` | GTM cookies flag |

## Env Files

| File | Mode | Build Command |
|------|------|---------------|
| `.env.development` | `development` | `npm run dev` / `npm run build:dev` |
| `.env.staging` | `staging` | `npm run build:staging` |
| `.env.production` | `production` | `npm run build:production` |

## Constants (`src/utils/constants.ts`)

All env vars are re-exported from this file as named constants:

```typescript
import { BASE_API_URL, HTTP_REQUEST_TIMEOUT, FILE_SERVICE_API_URL, CLOUD_FRONT_PATH, WHITE_LIST_ARRAY, ... } from '@/utils/constants'
```

## Vite Config (`vite.config.ts`)

- Vue plugin with custom element support: tags starting with `ssk-` are treated as native web components
- Path alias: `@` → `src/`
- No proxy configured — API requests go directly cross-origin
