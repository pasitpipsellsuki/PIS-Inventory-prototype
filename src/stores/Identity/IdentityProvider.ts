import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL } from '@/utils/constants'
import HttpRequest from '../http_request'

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
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new IdentityProvider()
    }
    return this.instance
  }

  static async checkSession(refId: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/session`, { params: { ref_id: refId } })
  }
}
