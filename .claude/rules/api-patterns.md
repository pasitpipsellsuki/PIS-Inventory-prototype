# API Integration Patterns

## Two-File Pattern (Module + Provider)

Every API domain follows a strict two-file pattern:

```
src/stores/<Domain>/
  <Domain>Module.ts    # Pinia store — state + actions
  <Domain>Provider.ts  # Singleton class — axios instance + HTTP calls
```

### Provider Pattern

```typescript
import axios from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL } from '@/utils/constants'
import HttpRequest from '../http_request'

export class DomainProvider extends HttpRequest {
  private static instance: DomainProvider | null = null
  axios: AxiosInstance

  constructor() {
    super()
    this.axios = axios.create({
      baseURL: BASE_API_URL,
      timeout: HTTP_REQUEST_TIMEOUT,
    })
    this.axios.defaults.headers = HttpRequest.getInstanceHeaders()

    // 401/403 → redirect to session-expired
    this.axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 403 || error.response?.status === 401) {
          const storeIframe = useIframe()
          router.push({ path: '/session-expired', query: { ref_id: storeIframe.refId } })
        }
        throw error
      }
    )
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new DomainProvider()
    }
    return this.instance
  }

  static async getItems(params: any) {
    const instance = this.getInstance()
    return instance.axios.get('/items', { params })
  }
}
```

### Module Pattern

```typescript
import { defineStore } from 'pinia'
import { DomainProvider } from './DomainProvider'

export const useDomain = defineStore('domain', {
  state: (): DomainState => ({
    items: [],
    total: 0,
  }),
  actions: {
    async getItems(params: any) {
      const response = await DomainProvider.getItems(params)
      this.items = response.data.results
      this.total = response.data.total
    },
  },
})
```

## HttpRequest Base Class (`src/stores/http_request.ts`)

- Module-level shared `axiosInstance` (singleton)
- `setHeader(field, value)` — sets on the shared instance (`axiosInstance.defaults.headers.common`)
- `getInstanceHeaders()` — static, returns the shared headers object reference
- All Providers assign the same headers object: `this.axios.defaults.headers = HttpRequest.getInstanceHeaders()`

**Important**: Because all Providers share the same headers reference, calling `this.setHeader()` affects all subsequent requests across all Providers.

## Common Query Params

`refId` must be included in all product/permission API calls. It comes from `useIframe().refId`.

## Error Handling

- 401/403: All Provider interceptors redirect to `/session-expired?ref_id=...`
- Cancelled requests (`error.message === 'canceled'`): silently ignored in Module actions
- All other errors: re-thrown to caller

## File Upload Pattern

`FileServiceProvider` tracks upload progress via callback passed into the Module action. Progress updates are stored in Module state and displayed in UI.
