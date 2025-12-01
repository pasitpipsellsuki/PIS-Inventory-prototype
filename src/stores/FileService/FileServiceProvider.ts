import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { HTTP_REQUEST_TIMEOUT, BASE_API_URL, CLOUD_FRONT_PATH } from '@/utils/constants'
import HttpRequest from '../http_request'

export class FileServiceProvider extends HttpRequest {
  private static instance: FileServiceProvider | null = null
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
      this.instance = new FileServiceProvider()
    }
    return this.instance
  }

  static async uploadProductImage(
    file: File,
    ref_id: string,
    onUploadProgress: (progress: number) => void
  ) {
    const instance = this.getInstance();
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await instance.axios.post(`/upload_file`, formData, {
        headers: {
          ...Object.fromEntries(Object.entries(HttpRequest.getInstanceHeaders())),
          'Content-Type': 'multipart/form-data'
        },
        params: { ref_id },
        onUploadProgress: (progressEvent: any) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onUploadProgress(progress);
        }
      });

      console.log("[UPLOAD] SUCCESS response =", response);

      // const fileAccessURL = `${CLOUD_FRONT_PATH}${response.data.filePathURL}`;

      return {
        response
        // fileRecordId: response.data.fileRecordId,
        // fileAccessURL
      };
    } catch (err: any) {
      console.error("[UPLOAD] ERROR in uploadProductImage:", err);

      if (err.response) {
        console.error("[UPLOAD] err.response =", err.response);
        throw new Error(`Upload failed: ${err.response.data?.error || err.message}`);
      } else if (err.request) {
        console.error("[UPLOAD] No response from server:", err.request);
        throw new Error(`Upload failed: no response from server`);
      } else {
        throw new Error(`Upload failed: ${err.message}`);
      }
    }
  }
}
