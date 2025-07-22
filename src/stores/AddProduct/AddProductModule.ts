import { defineStore } from 'pinia'
import { AddProductProvider } from './AddProductProvider'
import type { AddProductState } from '@/entity/Interface/PiniaStore/AddProductState'
import { FileServiceProvider } from '../FileService/FileServiceProvider'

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
      try {
        let uploadProgress = 0

        const resp = await FileServiceProvider.uploadProductImage(productImage, refId, (progress) => {
          // Callback function to update the progress
          uploadProgress = progress
          this.SET_PRODUCT_IMAGE_STATUS_PERCENTS(uploadProgress, index)
          this.SET_IS_ON_UPLOAD_IMAGE(true)
        })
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
