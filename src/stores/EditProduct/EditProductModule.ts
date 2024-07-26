import { defineStore } from 'pinia'
import { EditProductProvider } from './EditProductProvider'
import type { ProductImage } from '../../entity/Type/Product/ProductImage'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import type { VariantItems } from '../../entity/Type/Product/VariantItems'
import type { Product } from '../../entity//Type/Product/Product'
import type { storeSettingItems } from '@/entity/Type/Product/SettingItems'
import type { ErrMsgToastEditProduct } from '@/entity/Type/toast/editToast'

export const useEditProduct = defineStore('edit-product', {
  state: () => ({
    productName: '',
    productCode: '',
    productDescription: '',
    productPrice: 0,
    productSku: '',
    productTags: [],
    productUnit: '',
    productStock: 0,
    productBarCode: '',
    productImages: [] as ProductImage[],
    productMainVariant: [] as VariantItems[],
    productVariant: [] as ProductVariantItem[],
    productSetting: [] as storeSettingItems[],
    productItemById: {} as Product,
    productImageStatusPercents: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    isOnUploadImage: false,
    productType: '',
    skuRunningNumber: 0,
    skuRunningNumberTemp: 0,
    isOpenToastEditProduct: false,
    isToastEditProductError: false,
    errMsgToastEditProduct: {
      mainMsg: 'ไม่สามารถบันทึกการเปลี่ยนแปลง',
      subMsg: 'เกิดข้อผิดพลาด กรุณาลองใหม่ภายหลัง'
    } as ErrMsgToastEditProduct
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
    async uploadProductImageOnEdit(productImage: any, index: number) {
      try {
        let uploadProgress = 0

        const resp = await EditProductProvider.uploadProductImage(productImage, (progress) => {
          // Callback function to update the progress
          uploadProgress = progress
          this.SET_PRODUCT_IMAGE_STATUS_PERCENTS(uploadProgress, index)
          this.SET_IS_ON_UPLOAD_IMAGE(true)
        })
        this.SET_PRODUCT_IMAGE_ON_EDIT(resp.data)
        this.SET_PRODUCT_IMAGE(resp.data)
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
    async getProductItemById(id: string, refId: string) {
      try {
        this.SET_PRODUCT_ITEM_BY_ID([])
        const resp = await EditProductProvider.getProductById(id, refId)

        this.SET_SKU_RUNNING_NUMBER_TEMP(resp.data.sku_running_number)

        const productVariantOption = resp.data.variant_option.map((data: any, index: number) => ({
          _id: index,
          variant: data.key || '',
          subVariant: data.values || []
        })) as VariantItems[]

        // // Check if all variants and sub-variants are empty
        // const allEmpty = productVariantOption.every(
        //   (option) => option.variant === '' && option.subVariant.length === 0
        // )

        // If all variants and sub-variants are empty, set productVariantOption to an empty array
        // if (allEmpty) {
        //   productVariantOption = []
        // }

        const results = {
          id: resp.data.id,
          productImage: resp.data.images.map((data: any, index: number) => ({
            id_index: index,
            id: data.id,
            content: 'item-image-template',
            image_url: data.image_url
          })),
          productName: resp.data.name,
          productCode: resp.data.code,
          productSKU: resp.data.sku,
          productDescription: resp.data.description,
          productPrice: resp.data.price.toString(),
          productType: resp.data.type,
          productDate: resp.data.created_at,
          productVariantOption: productVariantOption,
          productVariantDetails: resp.data.variant,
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
      } catch (err: any) {
        throw { data: err.response?.data, status: err.response?.status }
      }
    },
    async deleteProductImageOnFileSystem(image_url: string) {
      try {
        const resp = await EditProductProvider.deleteProductImageOnFileSystem(image_url)
      } catch (err) {
        throw new Error(`delete image item failed: ${err}`)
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
      this.productImages.push(value)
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
      this.productItemById.productImage.push(value)
    },
    SET_PRODUCT_IMAGE_STATUS_PERCENTS(value: number, index: number) {
      this.productImageStatusPercents[index] = value
    },
    SET_IS_ON_UPLOAD_IMAGE(value: boolean) {
      this.isOnUploadImage = value
    },
    DELETE_PRODUCT_IMAGE_ON_EDIT(image_url: any) {},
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
    SET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT(mainMsg: string, subMsg: string) {
      this.errMsgToastEditProduct.mainMsg = mainMsg
      this.errMsgToastEditProduct.subMsg = subMsg
    },
    RESET_ERROR_MESSAGE_TOAST_EDIT_PRODUCT() {
      this.errMsgToastEditProduct.mainMsg = 'ไม่สามารถบันทึกการเปลี่ยนแปลง'
      this.errMsgToastEditProduct.subMsg = 'เกิดข้อผิดพลาด กรุณาลองใหม่ภายหลัง'
    }
  }
})
