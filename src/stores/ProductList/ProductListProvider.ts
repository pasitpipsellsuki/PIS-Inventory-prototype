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
      'MTcxNzQ5MDk4OXxvbDBaTHYwZzgxY1VjVW5DaEU5eTlNZUtWS29pZHplM1JWY3dDMk1mbGhISF9sTUYyakxpWEljT0I5VVhBclp4Umdaak5ERDdFVXRRTUx1MXlzSjQyNXZfT1JNUVRJLUtSUC1DUnFId0RHOVY3QmRRMnkyTUt5LXNjalotNGdJeldPc0xPR2F0NEJvT0tlTVN6SDF0TTVKeTNqdGlteENwUGhvMnVZc1dnSUtaWE45WmsxWW5uMFhNazFxakdNWHgtZFpfc0RObXRURThTTHRsY1F5dnFZSndKbjVwbTM2cXNVSjNaUzJNTE5LYURMbHJzWkdSTEVFT0EtYS05RjduWTByTVlFQWtuazJZc2JCX1k1TTRMdz09fLdUHNlJYtcgyZ898TTwk_UrCFU_RPX976NaeZRxiTtR',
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
