import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig } from 'axios'; 
import { BASE_API_URL, HTTP_REQUEST_TIMEOUT } from '@/utils/constants'

const axiosInstance = axios.create({
  baseURL: BASE_API_URL,
  timeout: HTTP_REQUEST_TIMEOUT 
})

class HttpRequest {
  private axiosInstance: AxiosInstance;

  constructor () {
    this.axiosInstance = axiosInstance

    this.axiosInstance.interceptors.response.use((config: AxiosRequestConfig) => config.data)
  }

  public setHeader(field: string, value: string): void {
    this.axiosInstance.defaults.headers.common[field] = value
  }

  fetch (methodName :string , data :object) {
    return this.axiosInstance.get(methodName, { params: data })
  }

  create (methodName :string, data :object) {
    return this.axiosInstance.post(methodName, data)
  }

  update (methodName :string, data :object, params :any) {
    return this.axiosInstance.put(methodName, data, { params })
  }

  edit (methodName :string, data :object) {
    return this.axiosInstance.patch(methodName, data)
  }

  remove (methodName :string, data :object) {
    return this.axiosInstance.delete(methodName, { data })
  }

  delete (methodName:string, id:string) {
    return this.axiosInstance.delete(methodName, { params: { id } })
  }

  static request (type:any, url:string, data:object) {
    let promise = null
    switch (type) {
      case 'GET': promise = axios.get(url, { params: data })
        break
      case 'POST': promise = axios.post(url, data)
        break
      case 'PUT': promise = axios.put(url, data, { params: data })
        break
      case 'PATCH': promise = axios.patch(url, data)
        break
      case 'DELETE': promise = axios.delete(url, data)
        break
      default: promise = axios.get(url, { params: data })
    }
    return promise
  }

  static getInstanceHeaders = () => axiosInstance.defaults.headers
}

export default HttpRequest
