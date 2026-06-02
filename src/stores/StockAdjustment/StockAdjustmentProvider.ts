import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL } from '@/utils/constants'
import HttpRequest from '@/stores/http_request'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'
import type { AdjustmentPayload } from '@/entity/Type/Product/StockAdjustment'

export class StockAdjustmentProvider extends HttpRequest {
  private static instance: StockAdjustmentProvider | null = null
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
      this.instance = new StockAdjustmentProvider()
    }
    return this.instance
  }

  static async submitAdjustment(_payload: AdjustmentPayload) {
    this.getInstance()
    await new Promise((resolve) => setTimeout(resolve, 400))
    return { data: { success: true as const } }
  }
}
