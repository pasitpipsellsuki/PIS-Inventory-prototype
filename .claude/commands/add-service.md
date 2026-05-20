# Add a New API Service

Scaffold Module + Provider for a new API domain.

## Arguments
- `$ARGUMENTS` — domain name in PascalCase (e.g., `Category`, `Promotion`)

## Steps
1. Parse the domain name from `$ARGUMENTS`
2. Create entity types at `src/entity/Interface/PiniaStore/<Domain>State.ts`
3. Create `src/stores/<Domain>/<Domain>Provider.ts`:
   - Extend `HttpRequest`
   - Singleton pattern with `static getInstance()`
   - Set `x-user-id` header via `this.setHeader('x-user-id', USER_ID)`
   - Add 401/403 interceptor that redirects to `/session-expired`
4. Create `src/stores/<Domain>/<Domain>Module.ts`:
   - Pinia store with `defineStore`
   - State matches interface from step 2
   - Actions call Provider static methods

## Provider Template
```typescript
import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL, USER_ID } from '@/utils/constants'
import HttpRequest from '../http_request'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'

export class DomainProvider extends HttpRequest {
  private static instance: DomainProvider | null = null
  axios: AxiosInstance

  constructor() {
    super()
    this.axios = axios.create({ baseURL: BASE_API_URL, timeout: HTTP_REQUEST_TIMEOUT })
    this.axios.defaults.headers = HttpRequest.getInstanceHeaders()
    this.setHeader('x-user-id', USER_ID)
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
    if (!this.instance) this.instance = new DomainProvider()
    return this.instance
  }

  static async getItems(params: any) {
    return this.getInstance().axios.get('/items', { params })
  }
}
```
