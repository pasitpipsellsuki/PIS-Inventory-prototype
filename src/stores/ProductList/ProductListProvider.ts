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
      'MTcxNzQ5MjYyOHxTOU5zanVmY0VCV1ZjTE93OFE4LWppSl9sMGw5MkJERmRhZl9DZGYyRVRUYUg2U3QwTEF0ektXeTU5RTRKaWw0MGl2OFlOcGRveFVyQUpCWTNLaG1EeUdLOENnS2pnUXhXZnkyM2swell3N3N1cGttOC1OQ3E5ZlNvamU1MDVQUFQ4Y3hJbXdmek1SSHA2enJvTWU1TkZJQjFNQzRNeC03MEJQbkFQMmlZbjExbU9FeEppN1R3dkRCa1MxZTI0X0ltUFZ6cUd0T2xLN0VtajBkeGhXYjMxUkFNUXF0Zjdfa0MxOHVxNzh2d2F0Tm9zcmtWdXFRb05OYUhTbFJ4RVpWWUtwQWM5dzRvVVhaT2x0MTNhOS1JZz09fPYoexezPONnIp9gnymz13CxMvLYvJw6cxjLfh0SQYmV',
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
