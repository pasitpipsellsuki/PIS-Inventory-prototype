import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL, API_KEY } from '@/utils/constants'
import HttpRequest from '../http_request'
import router from '@/router'
import type { BodyCookie } from '@/entity/Type/Identity/CookieBody'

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

    this.axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 403) {
          console.log('navigate error')
          router.push('/session-expired')
        }
        throw error
      }
    )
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

  static async checkSession() {
    const instance = this.getInstance()
    return instance.axios.get(`/session`)
  }
}
