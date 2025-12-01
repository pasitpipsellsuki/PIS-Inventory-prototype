import { defineStore } from 'pinia'
import { AddProductProvider } from './AddProductProvider'
import type { AddProductState } from '@/entity/Interface/PiniaStore/AddProductState'
import { FileServiceProvider } from '../FileService/FileServiceProvider'
import HttpRequest from '../http_request'

export const useAddProduct = defineStore('add-product', {
  state: (): AddProductState =>
  ({
    productName: '',
    productCode: '',
    productDescription: '',
    productTag: [],
    productUnit: '',
    productPrice: 0,
    productStock: 0,
    productBarCode: '',
    productSku: '',
    productImages: [],
    productMainVariant: [],
    productVariant: [],
    productItemIdOnEdit: '',
    productSetting: [],
    isFormModeEdit: false,
    isFormModeAdd: false,
    productImagesOnEdit: [],
    productImageStatusPercents: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    isOnUploadImage: false,
    isOnSingleVariantProduct: true,
    isOpenToastAddProduct: false,
    skuRunningNumber: 1,
    thumbnailImageId: ''
  }),
  actions: {
    async addProduct(body: any) {
      console.log("[ADD PRODUCT BODY]", JSON.stringify(body, null, 2))
      try {
        const resp = await AddProductProvider.addProduct(body)
        return resp.data
      } catch (err: any) {
        if (err.response?.data) {
          const message = err.response?.data.error
          throw new Error(`unknown error: ${message}`)
        }
        throw new Error(`unknown error: ${err}`)
      }
    },
    async checkAvailableProductCode(productCode: string, refId: string) {
      try {
        const resp = await AddProductProvider.checkAvailableProductCode(productCode, refId)
        return resp.data
      } catch (err: any) {
        if (err.response?.data) {
          const code = err.response?.data.error_code
          const message = err.response?.data.error
          throw new Error(`unknown error: ${message} code : ${code}`)
        }
        throw new Error(`unknown error: ${err}`)
      }
    },
    async checkAvailableProductSkuVariant(productSku: string) {
      try {
        const resp = await AddProductProvider.checkAvailableProductSkuVariant(productSku)
        return resp.data
      } catch (err: any) {
        if (err.response?.data) {
          const code = err.response?.data.error_code
          const message = err.response?.data.error
          throw new Error(`unknown error: ${message} code : ${code}`)
        }
        throw new Error(`unknown error: ${err}`)
      }
    },
    async uploadProductImage(productImage: File, refId: string, index: number) {
      console.log("----------------------------------------------------------");
      console.log(`[UPLOAD] START index=${index}`);
      console.log(`[UPLOAD] file=`, productImage);
      console.log(`[UPLOAD] file.name= ${productImage.name}`);
      console.log(`[UPLOAD] file.size= ${productImage.size}`);
      console.log(`[UPLOAD] refId= ${refId}`);
      console.log(`[UPLOAD] store.isOnUploadImage before=`, this.isOnUploadImage);
      console.log("----------------------------------------------------------");

      try {
        let uploadProgress = 0;

        // 1) Log Axios config ก่อนยิงจริง
        const headers = Object.fromEntries(Object.entries(HttpRequest.getInstanceHeaders()));
        console.log("[UPLOAD] Axios headers=", headers);
        console.log("[UPLOAD] Axios baseURL=", FileServiceProvider.getInstance().axios.defaults.baseURL);

        const resp = await FileServiceProvider.uploadProductImage(
          productImage,
          refId,
          (progress) => {
            uploadProgress = progress;
            console.log(`[UPLOAD] PROGRESS index=${index}: ${uploadProgress}%`);

            this.SET_PRODUCT_IMAGE_STATUS_PERCENTS(uploadProgress, index);
            this.SET_IS_ON_UPLOAD_IMAGE(true);
          }
        );

        // 2) RAW Response — ตอนนี้ resp คือ object ตรง ๆ
        console.log("[UPLOAD] RAW response:", resp);

        // 3) ตรวจสอบ field
        if (!resp) {
          console.error("[UPLOAD] ERROR: response = undefined !!!");
        } else {
          console.log("[UPLOAD] response.fileRecordId =", resp);
          // console.log("[UPLOAD] response.fileAccessURL =", resp.fileAccessURL);
        }

        console.log(`[UPLOAD] SUCCESS index=${index}`);
        console.log("----------------------------------------------------------");

        return resp; // return object ตรง ๆ ไม่ต้อง .data อีกแล้ว

      } catch (err: any) {
        console.log("----------------------------------------------------------");
        console.error(`[UPLOAD] ERROR index=${index}:`, err);

        // log axios error ครบทุกแนว
        if (err.response) {
          console.error("[UPLOAD] ERROR: err.response =", err.response);
          console.error("[UPLOAD] ERROR: err.response.data =", err.response.data);
          console.error("[UPLOAD] ERROR: err.response.status =", err.response.status);
        } else if (err.request) {
          console.error("[UPLOAD] ERROR: No response from server");
          console.error("[UPLOAD] ERROR: err.request =", err.request);
        } else {
          console.error("[UPLOAD] ERROR: message =", err.message);
        }
        console.log("----------------------------------------------------------");

        if (err.response?.data) {
          throw new Error(`unknown error: ${err.response.data.error} code : ${err.response.data.error_code}`);
        }

        throw new Error(`unknown error: ${err}`);
      }
    },
    SET_PRODUCT_NAME(value: string) {
      this.productName = value
    },
    SET_PRODUCT_CODE(value: string) {
      this.productCode = value
    },
    SET_PRODUCT_DESCRIPTION(value: string) {
      this.productDescription = value
    },
    SET_PRODUCT_PRICE(value: string) {
      this.productPrice = parseFloat(value)
    },
    SET_PRODUCT_STOCK(value: number) {
      this.productStock = value
    },
    SET_PRODUCT_BARCODE(value: string) {
      this.productBarCode = value
    },
    SET_PRODUCT_SKU(value: string) {
      this.productSku = value
    },
    SET_PRODUCT_IMAGE(value: any) {
      this.productImages = value
    },
    SET_PRODUCT_IMAGE_ARRAY(value: any) {
      this.productImages = value
    },
    SET_PRODUCT_MAIN_VARIANT(value: any) {
      this.productMainVariant = value
    },
    SET_PRODUCT_VARIANT(value: any) {
      this.productVariant = value
    },
    SET_PRODUCT_ITEM_ID_ON_EDIT(value: string) {
      this.productItemIdOnEdit = value
    },
    SET_PRODUCT_IMAGE_ON_EDIT(value: any) {
      this.productImagesOnEdit.push = value
    },
    SET_PRODUCT_IMAGE_STATUS_PERCENTS(value: number, index: number = 0) {
      this.productImageStatusPercents[index] = value
    },
    SET_IS_ON_UPLOAD_IMAGE(value: boolean) {
      this.isOnUploadImage = value
    },
    SET_PRODUCT_TAG(value: string[]) {
      this.productTag = value
    },
    SET_PRODUCT_UNIT(value: string) {
      this.productUnit = value
    },
    SET_PRODUCT_SETTING(value: any) {
      this.productSetting = value
    },
    SET_IS_ON_SINGLE_VARIANTS(value: boolean) {
      this.isOnSingleVariantProduct = value
    },
    SET_IS_OPEN_TOAST_ADD_PRODUCT(value: boolean) {
      this.isOpenToastAddProduct = value
    },
    SET_SKU_RUNNING_NUMBER(value: number) {
      this.skuRunningNumber = value
    },
    SET_THUMBNAILIMAGEID(value: string) {
      this.thumbnailImageId = value
    }
  }
})
