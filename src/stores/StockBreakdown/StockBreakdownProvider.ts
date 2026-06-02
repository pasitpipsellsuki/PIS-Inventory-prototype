import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL } from '@/utils/constants'
import HttpRequest from '@/stores/http_request'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'
import type { StockLocation } from '@/entity/Type/Product/StockLocation'
import { getMockStockLocations, getMockStockSummary } from '@/utils/mockStock'

// Sentinel productId that forces the mocked breakdown fetch to fail, so the
// AC9 load-failure path (inline error + retry) is testable without a backend.
export const BREAKDOWN_ERROR_PRODUCT_ID = '__breakdown_error__'

export class StockBreakdownProvider extends HttpRequest {
  private static instance: StockBreakdownProvider | null = null
  axios: AxiosInstance

  constructor() {
    super()
    this.axios = axios.create({
      baseURL: BASE_API_URL,
      timeout: HTTP_REQUEST_TIMEOUT,
      withCredentials: true
    })
    this.axios.defaults.headers = HttpRequest.getInstanceHeaders()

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
      this.instance = new StockBreakdownProvider()
    }
    return this.instance
  }

  // Mocked like StockAdjustmentProvider: simulated network delay, AbortSignal
  // support (so an in-flight request can be abandoned), and a forced error case.
  static async fetchBreakdown(
    productId: string,
    signal?: AbortSignal,
    forceError = false
  ): Promise<{ data: StockLocation[] }> {
    this.getInstance()

    await new Promise<void>((resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException('Aborted', 'AbortError'))
        return
      }
      const timer = setTimeout(resolve, 450)
      signal?.addEventListener(
        'abort',
        () => {
          clearTimeout(timer)
          reject(new DOMException('Aborted', 'AbortError'))
        },
        { once: true }
      )
    })

    // A product whose stock failed to load on the list (loadError scenario)
    // must also fail in the breakdown — never present as "no location".
    if (forceError || productId === BREAKDOWN_ERROR_PRODUCT_ID || getMockStockSummary(productId).loadError) {
      throw new Error('breakdown_fetch_failed')
    }

    return { data: getMockStockLocations(productId) }
  }
}
