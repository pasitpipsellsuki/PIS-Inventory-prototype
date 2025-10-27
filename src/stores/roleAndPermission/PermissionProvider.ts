import axios from 'axios'
import type { AxiosInstance, AxiosResponse } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL } from '@/utils/constants'
import HttpRequest from '../http_request'
import type { GetPermissionResponse } from '@/entity/Type/permission/permissionResponse'

export class PermissionProvider extends HttpRequest {
  private static instance: PermissionProvider | null = null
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

  setBaseURL(url: string) {
    this.axios.defaults.baseURL = url
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new PermissionProvider()
    }
    return this.instance
  }

  static async getPermissions(ref_id: string): Promise<AxiosResponse<GetPermissionResponse>> {
    const instance = this.getInstance()
    return instance.axios.get<GetPermissionResponse>('/permissions', { params: { ref_id } })
  }
}
