import type { ImageItem } from '@/entity/Type/Product/ProductItem'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductVariantDetails } from '@/entity/Type/Product/ProductVariantDetails'
import type { storeSettingItems } from './SettingItems'

export type Product = {
  id: string
  productImage: ImageItem[]
  productName: string
  productCode: string
  productDescription: string
  productPrice: string
  productType: string
  productBarcode: string
  productStock: string
  productDate: string
  productVariantOption: VariantItems[]
  productVariantDetails: ProductVariantDetails[]
  productAction: string
  productExpandAction: string
  productUnit: string
  productTags: []
  productSetting: storeSettingItems[]
  refId: string
}

export type ProductType = 'physical' | 'digital' | 'service'
