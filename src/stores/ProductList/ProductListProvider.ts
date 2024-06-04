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
  document.cookie = `${name}=${
    value || ''
  }${expires}; Domain=.dev.sellsuki.com; path=/; SameSite=None; Secure`
}

function clearCookie() {
  document.cookie = 'ory_kratos_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
  document.cookie = 'sellsuki_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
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
    clearCookie()
    setCookie(
      'ory_kratos_session',
      'MTcxNzQ5NDgxMHxFdnlnUldlZFlSTzlIeWJ2YmVQSUdfOTFNSWp6Sk1zQ29XMmdYYjFoelhwZ2JfbUFXbGFWQlhkYmFuMnpoLVU5S1djd25MTjVOZENpYmxxcFBIR3ZxMzg5QWdJVUdHRHpsUE5jLW1mSGRqYWRWWmpvRmdFc2hDbnM4WDhEQktqTlhhdVA3Nm9mdXJzREJadEVzbmtudk5Gd3lYOTQ2LUgxclI2Y0xHQ2VOTnE5V0M5MGEyNHYzSmJfakRrNV9BV2lYSXdubXRpSUpILUt4cE5ZU1dsNWMzRlVyRndfVVdPOUlSNGc5by1YZmJHajNXWURSTE5YTzhHSmxjOGxEY3U0UnFPZ3Z5Unp6ZW5QRUJ3UkRxNE1aUT09fHiUqBXq0kzylO0wOp8cesG2CsIVRzGNkHckA-XgyHsD',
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
