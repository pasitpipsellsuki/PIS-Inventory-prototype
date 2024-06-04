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
  document.cookie = `${name}=${value || ''}${expires}; path=/; SameSite=Lax`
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
      'cookie_session',
      'MTcxNzQ4NTY2NXxFN2kwcWxwdERBRTFwZHZMUElfcDQ2MGhxTU93N3lsT1J6V2dLZlJyNGV0M09KRjVnd3pwa01vMEl5R1JUbGRnWWFQck12ZkZXRUs3bGpnNXdieTByYWNQRTNKT2xCUGY4OExTbTdQbUJrWFRSNldqVk8xWXg4aTVLUTFoTGJNWE4wNTVVbkFOaDAxNERVZFEyM3ZIWUg1YV9BRDY2Zl9RQWVhcThXRW16N29NZ3UtVXBDNGVrQWxhRWpGcmRfSlZZZmVQaTc4NHZJUlJxU3FnWGZVcVRKcHlnWnRKTDBtbmM1WDdXc1loZEtiM3I0dDdDeXpyaUhuOWU4dUJycnEtSnpBN3RfVFBVYTF6dEhXTHIzb0hKdz09fHZBEV2ennsfiCTcUjlZOr5_QRGsAHKVN9m63-7t0Lwb',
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
