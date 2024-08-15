import type { ProductImage } from '@/entity/Type/Product/ProductImage'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'

export interface AddProductState {
  productName: string
  productCode: string
  productDescription: string
  productTag: string[]
  productUnit: string
  productPrice: number
  productStock: number
  productBarCode: string
  productSku: string
  productImages: ProductImage[]
  productMainVariant: VariantItems[]
  productVariant: ProductVariantItem[]
  productItemIdOnEdit: string
  productSetting: any[]
  isFormModeEdit: boolean
  isFormModeAdd: boolean
  productImagesOnEdit: ProductImage[]
  productImageStatusPercents: number[]
  isOnUploadImage: boolean
  isOnSingleVariantProduct: boolean
  isOpenToastAddProduct: boolean
  skuRunningNumber: number
  thumbnailImageId: string
}
