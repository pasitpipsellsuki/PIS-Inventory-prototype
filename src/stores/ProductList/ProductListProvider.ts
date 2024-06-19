import axios from 'axios'
import type { AxiosInstance } from 'axios'
import type { RouterQueryPath } from '@/entity/Type/queryString/RouterQuery'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL, API_KEY } from '@/utils/constants'
import HttpRequest from '../http_request'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'

export class ProductListProvider extends HttpRequest {
  private static instance: ProductListProvider | null = null
  axios: AxiosInstance
  constructor() {
    super()
    this.axios = axios.create({
      baseURL: BASE_API_URL,
      timeout: HTTP_REQUEST_TIMEOUT,
      withCredentials: true
    })

    this.axios.defaults.headers = HttpRequest.getInstanceHeaders()
    this.setHeader('x-api-key', API_KEY)

    this.axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 403 || error.response?.status === 401) {
          const storeIframe = useIframe()
          const route: RouterQueryPath = { path: '/session-expired' }
          if (storeIframe.refId) route.query = { ref_id: storeIframe.refId }
          router.push(route)
        }
        throw error
      }
    )
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new ProductListProvider()
    }
    return this.instance
  }

  static async getProducts(queryParams: any) {
    const instance = this.getInstance()
    return instance.axios.get('/products', { params: queryParams })
  }

  static async getProductById(id: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/products/${id}`)
  }

  static async deleteProductById(id: string, refId: string) {
    const instance = this.getInstance()
    return instance.axios.delete(`/products/delete/${id}/refID/${refId}`)
  }
}
