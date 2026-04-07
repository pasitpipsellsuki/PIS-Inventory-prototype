import type { ProductImage } from '@/entity/Type/Product/ProductImage'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { storeSettingItems } from '@/entity/Type/Product/SettingItems'
import type { Product } from '@/entity//Type/Product/Product'

export interface EditProductState {
  productName: string
  productCode: string
  productDescription: string
  productPrice: number
  productSku: string
  productTags: []
  productUnit: string
  productStock: number
  productBarCode: string
  productImages: ProductImage[]
  productMainVariant: VariantItems[]
  productVariant: ProductVariantItem[]
  productSetting: storeSettingItems[]
  productItemById: Product
  productImageStatusPercents: number[]
  isOnUploadImage: boolean
  productType: string
  skuRunningNumber: number
  skuRunningNumberTemp: number
  isOpenToastEditProduct: boolean
  isToastEditProductError: boolean
  thumbnailImageId: string
  version: number
}
