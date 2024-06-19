import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL, API_KEY } from '@/utils/constants'
import HttpRequest from '../http_request'

function setCookie(name: string, value: string, days: number) {
  let expires = ''
  if (days) {
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    expires = '; expires=' + date.toUTCString()
  }
  document.cookie = `${name}=${value || ''}${expires}; Domain=.dev.sellsuki.com; path=/;`
}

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
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new ProductListProvider()
    }
    return this.instance
  }

  static async getProducts(queryParams: any) {
    const instance = this.getInstance()
    setCookie(
      'sellsuki_session',
      'MTcxNzQ4OTQ4MHxyS0Y3VDl3dndEdFp1b3NLXy01cGJ2UnJXVWZKUW5vVHBrV183bjNnc2Y5dWZFdU5Cb2NhVllGdEJnTUZySjhIUW1fSGpYaGJlcGM3VXk0QmlmUFBrcmh5a1M2eF91Wk1XWDl5c3VkMG80R0pWS3FLSllZb0hiT09adFN2Wm1XRk1nYmRjcTJhMjRmcl9zZjJPcnBOeDRwTi1mTllHUDhiclRWRFB6MG9zWWRQcHY5V1d5UmxoM0ZuUWZ3M0FmYUFmeEpVUVpnbGZqbTBvVnpRNm5DWmtSVmJpR0NFNFlLYnVEczl2Nlp5Zm45OGxQOWNhZTJ5VDFNQ09RSnhleFp2bUFIZk5tWTBweGRPV1lvblI0VVJ8njJq_Y6iEdJsSA1W595vInTDp-DpIVxy7ldclSqp8gM=',
      1
    )
    return instance.axios.get('/products', { params: queryParams })
  }

  static async getProductById(id: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/products/${id}`)
  }

  static async deleteProductById(id: string, companyId: string) {
    const instance = this.getInstance()
    return instance.axios.delete(`/products/delete/${id}/company/${companyId}`)
  }
}
