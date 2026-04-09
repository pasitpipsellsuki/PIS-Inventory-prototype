import type { ProductVariantDetails } from './../../entity/Type/Product/ProductVariantDetails'
import { defineStore } from 'pinia'
import { EditProductProvider } from './EditProductProvider'
import type { VariantItems } from '../../entity/Type/Product/VariantItems'
import type { EditProductState } from '@/entity/Interface/PiniaStore/EditProductState'
import type { respVariant } from '@/entity/Type/responseBody'
import { FileServiceProvider } from '../FileService/FileServiceProvider'

export const useEditProduct = defineStore('edit-product', {
  state: (): EditProductState => ({
    productName: '',
    productCode: '',
    productDescription: '',
    productPrice: 0,
    productSku: '',
    productTags: [],
    productUnit: '',
    productStock: 0,
    productBarCode: '',
    productImages: [],
    productMainVariant: [],
    productVariant: [],
    productSetting: [],
    productItemById: {
      id: '',
      productImage: [
        {
          id_index: 0,
          id: '',
          content: '',
          image_url: '',
          rawPath: ''
        }
      ],
      productName: '',
      productCode: '',
      productDescription: '',
      productPrice: '',
      productType: "physical",
      productBarcode: '',
      productStock: '',
      productDate: '',
      productVariantOption: [],
      productVariantDetails: [],
      productAction: '',
      productUnit: '',
      productTags: [],
      productSetting: [],
      refId: ''
    },
    productImageStatusPercents: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    isOnUploadImage: false,
    productType: '',
    skuRunningNumber: 0,
    skuRunningNumberTemp: 0,
    isOpenToastEditProduct: false,
    isToastEditProductError: false,
    thumbnailImageId: '',
    version: 0
  }),
  actions: {
    async editProduct(body: any, productId: string) {
      try {
        const resp = await EditProductProvider.editProduct(body, productId)
        return resp.data
      } catch (err: any) {
        throw { data: err.response?.data, status: err.response?.status }
      }
    },
    async uploadProductImageOnEdit(productImage: File, refId: string, index: number) {
      try {
        let uploadProgress = 0

        const resp = await FileServiceProvider.uploadProductImage(
          productImage,
          refId,
          (progress) => {
            // Callback function to update the progress
            uploadProgress = progress
            this.SET_PRODUCT_IMAGE_STATUS_PERCENTS(uploadProgress, index)
            this.SET_IS_ON_UPLOAD_IMAGE(true)
          }
        )
        return resp
      } catch (err: any) {
        if (err.response?.data) {
          const code = err.response?.data.error_code
          const message = err.response?.data.error
          throw new Error(`unknown error: ${message} code : ${code}`)
        }
        throw new Error(`unknown error: ${err}`)
      }
    },
    async getProductItemById(id: string, refId: string) {
      try {
        this.SET_PRODUCT_ITEM_BY_ID([])
        const resp = await EditProductProvider.getProductById(id, refId)
        this.SET_SKU_RUNNING_NUMBER_TEMP(resp.data.sku_running_number)

        const productVariantOption = resp.data.variant_option.map((data: any, index: number) => {
          const option = {
            _id: index,
            variant: data.key || '',
            subVariant: data.values || []
          }
          return option
        }) as VariantItems[]

        const productVariantDetail: ProductVariantDetails = resp.data.variant.map((variant: respVariant) => {
          const detail = {
            ...variant,
            images: [
              {
                id: variant.images[0]?.id || '',
                image_url: variant.images[0]?.image_url || '',
                images_index: variant.images[0]?.images_index || 0
              }
            ]
          }
          return detail
        })

        const productImages = resp.data.images.map((data: any, index: number) => {
          const img = {
            id_index: index,
            id: data.id,
            content: 'item-image-template',
            image_url: data.image_url,
            rawPath: data.image_url
          }
          return img
        })

        const results = {
          id: resp.data.id,
          productImage: productImages,
          productName: resp.data.name,
          productCode: resp.data.code,
          productSKU: resp.data.sku,
          productDescription: resp.data.description,
          productPrice: resp.data.price.toString(),
          productType: resp.data.type,
          productDate: resp.data.created_at,
          productVariantOption: productVariantOption,
          productVariantDetails: productVariantDetail,
          productAction: '',
          productBarcode: resp.data.barcode,
          productStock: resp.data.stock,
          productSetting: resp.data.customer_inputs,
          productTags: resp.data.tags,
          productUnit: resp.data.unit,
          productStatus: resp.data.status,
          refId: resp.data.ref_id
        }

        this.SET_PRODUCT_ITEM_BY_ID(results)
        this.SET_PRODUCT_PRICE(resp.data.price.toString())
        this.SET_PRODUCT_BARCODE(resp.data.barcode)
        this.SET_PRODUCT_STOCK(resp.data.stock)
        this.SET_PRODUCT_VERSION(resp.data.latest_version)

      } catch (err: any) {
        throw { data: err.response?.data, status: err.response?.status }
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
      this.productItemById.productImage = value
    },
    SET_PRODUCT_MAIN_VARIANT(value: any) {
      this.productMainVariant = value
    },
    SET_PRODUCT_VARIANT(value: any) {
      this.productVariant = value
    },
    SET_PRODUCT_ITEM_BY_ID(data: any) {
      this.productItemById = data
    },
    SET_PRODUCT_IMAGE_ON_EDIT(value: any) {
      this.productItemById.productImage = value
    },
    SET_PRODUCT_IMAGE_STATUS_PERCENTS(value: number, index: number) {
      this.productImageStatusPercents[index] = value
    },
    SET_IS_ON_UPLOAD_IMAGE(value: boolean) {
      this.isOnUploadImage = value
    },
    SET_PRODUCT_SETTING(value: any) {
      this.productSetting = value
    },
    SET_PRODUCT_TAG(value: any) {
      this.productTags = value
    },
    SET_PRODUCT_UNIT(value: any) {
      this.productUnit = value
    },
    SET_SKU_RUNNING_NUMBER(value: number) {
      this.skuRunningNumber = value
    },
    SET_SKU_RUNNING_NUMBER_TEMP(value: number) {
      this.skuRunningNumberTemp = value
    },
    SET_IS_OPEN_TOAST_EDIT_PRODUCT(value: boolean) {
      this.isOpenToastEditProduct = value
    },
    SET_IS_ERROR_TOAST_EDIT_PRODUCT(value: boolean) {
      this.isToastEditProductError = value
    },

    SET_THUMBNAILIMAGEID(value: string) {
      this.thumbnailImageId = value
    },
    SET_PRODUCT_VERSION(value: number) {
      this.version = value
    }
  }
})
