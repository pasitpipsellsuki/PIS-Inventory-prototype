import axios from 'axios'
import type { AxiosInstance } from 'axios'
import type { RouterQueryPath } from '@/entity/Type/queryString/RouterQuery'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL, API_KEY } from '@/utils/constants'
import HttpRequest from '../http_request'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'

export class EditProductProvider extends HttpRequest {
  private static instance: EditProductProvider | null = null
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
        if (error.response?.status === 403 || error.response?.status === 401) {
          const storeIframe = useIframe()
          const route: RouterQueryPath = { path: '/session-expired' }
          if (storeIframe.refId) route.query = { ref_id: storeIframe.refId }
          router.push(route)
        }
        throw error
      }
    )
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new EditProductProvider()
    }
    return this.instance
  }

  static async getProductById(id: string, refId: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/products/${id}/refID/${refId}`)
  }

  static async editProduct(body: any, id: string) {
    const instance = this.getInstance()
    return instance.axios.patch(`/products/${id}`, body)
  }

  static async checkAvailableProductCode(productCode: string, refId: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/products/code/${productCode}/refID/${refId}`)
  }

  static async uploadProductImage(productimage: any, onUploadProgress: (progress: number) => void) {
    const instance = this.getInstance()
    const formData = new FormData()
    formData.append('image', productimage)

    return instance.axios.post('/files', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      onUploadProgress: (progressEvent: any) => {
        // Calculate and call the callback with the upload progress
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        onUploadProgress(progress)
      }
    })
  }

  static async deleteProductImageOnFileSystem(image_url: string) {
    const instance = this.getInstance()
    return instance.axios.delete(`${image_url}`)
  }
}
