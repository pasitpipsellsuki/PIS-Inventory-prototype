import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, FILE_SERVICE_API_URL } from '@/utils/constants'
import HttpRequest from '../http_request'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'

export class FileServiceProvider extends HttpRequest {
  private static instance: FileServiceProvider | null = null
  axios: AxiosInstance
  constructor() {
    super()
    this.axios = axios.create({
      baseURL: FILE_SERVICE_API_URL,
      timeout: HTTP_REQUEST_TIMEOUT,
      withCredentials: true
    })
    this.axios.defaults.headers = HttpRequest.getInstanceHeaders()

    this.axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 403 || error.response?.status === 401) {
          const storeIframe = useIframe()
          router.push({ path: '/session-expired', query: { ref_id: storeIframe.refId } })
        }
        throw error
      }
    )
  }

  setBaseURL(url: string) {
    this.axios.defaults.baseURL = url
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new FileServiceProvider()
    }
    return this.instance
  }

  static async uploadProductImage(file: File, refID: string, onUploadProgress: (progress: number) => void) {
    const instance = this.getInstance()
    const formData = new FormData()
    formData.append('file', file)

    return instance.axios.post(`/upload/private`, formData, {
      headers: {
        ...Object.fromEntries(Object.entries(HttpRequest.getInstanceHeaders())),
        'Content-Type': 'multipart/form-data'
      },
      params: {
        refID,
        accessMode: 'ACCESS_URL'
      },
      onUploadProgress: (progressEvent: any) => {
        // Calculate and call the callback with the upload progress
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        onUploadProgress(progress)
      }
    })
  }
}
