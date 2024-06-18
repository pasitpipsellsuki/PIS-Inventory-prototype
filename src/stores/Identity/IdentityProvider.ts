import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL, API_KEY } from '@/utils/constants'
import HttpRequest from '../http_request'
import type { BodyCookie } from '@/entity/Type/Identity/IdentityBody'

export class IdentityProvider extends HttpRequest {
  private static instance: IdentityProvider | null = null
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
      this.instance = new IdentityProvider()
    }
    return this.instance
  }

  static async setCookie(body: BodyCookie) {
    const instance = this.getInstance()
    return instance.axios.post(`/setcookie`, body)
  }

  static async checkSession(refId: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/session`, { params: { ref_id: refId } })
  }
}
