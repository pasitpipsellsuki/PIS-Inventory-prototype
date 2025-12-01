import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL } from '@/utils/constants'
import HttpRequest from '../http_request'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'

export class AddProductProvider extends HttpRequest {
  private static instance: AddProductProvider | null = null
  axios: AxiosInstance
  constructor() {
    super()
    this.axios = axios.create({
      baseURL: BASE_API_URL,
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
      this.instance = new AddProductProvider()
    }
    return this.instance
  }

  // static async addProduct(body: any) {
  //   const instance = this.getInstance()
  //   return instance.axios.post('/products', body)
  // }

  static async addProduct(body: any) {
    const instance = this.getInstance()

    // ------------------------------
    // 1) LOG BODY ก่อนยิง API
    // ------------------------------
    console.log("--------------------------------------------------------")
    console.log("[ADD PRODUCT] START")
    console.log("[ADD PRODUCT] URL =", instance.axios.defaults.baseURL + "/products")
    console.log("[ADD PRODUCT] BODY =", JSON.stringify(body, null, 2))

    // ------------------------------
    // 2) LOG HEADERS ที่ใช้จริง
    // ------------------------------
    console.log("[ADD PRODUCT] HEADERS =", instance.axios.defaults.headers)

    try {
      const resp = await instance.axios.post('/products', body)

      // ------------------------------
      // 3) LOG RESPONSE RAW
      // ------------------------------
      console.log("[ADD PRODUCT] RESPONSE RAW =", resp)
      console.log("[ADD PRODUCT] RESPONSE DATA =", resp.data)
      console.log("--------------------------------------------------------")

      return resp
    } catch (error: any) {
      console.log("--------------------------------------------------------")
      console.error("[ADD PRODUCT] ERROR =", error)

      if (error.response) {
        console.error("[ADD PRODUCT] STATUS =", error.response.status)
        console.error("[ADD PRODUCT] ERROR DATA =", error.response.data)
      } else if (error.request) {
        console.error("[ADD PRODUCT] NO RESPONSE", error.request)
      } else {
        console.error("[ADD PRODUCT] UNKNOWN ERROR", error.message)
      }

      console.log("--------------------------------------------------------")
      throw error
    }
  }

  static async editProduct(body: any, id: string) {
    const instance = this.getInstance()
    return instance.axios.patch(`/products/${id}`, body)
  }

  static async checkAvailableProductCode(productCode: string, refId: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/products/code/${productCode}/refID/${refId}`)
  }

  static async checkAvailableProductSkuVariant(productSkuVariant: string) {
    const instance = this.getInstance()
    return instance.axios.get(`/products/sku-variant/${productSkuVariant}`)
  }
}