import type { ImageItem } from '@/entity/Type/Product/ProductItem'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'
import type { ProductVariantDetails } from '@/entity/Type/Product/ProductVariantDetails'
import type { storeSettingItems } from './SettingItems'
import type { ProductStockSummary } from '@/utils/mockStock'

export type Product = {
  id: string
  productImage: ImageItem[]
  productName: string
  productCode: string
  productDescription: string
  productPrice: string
  productType: ProductType
  productBarcode: string
  productStock: string
  productDate: string
  productVariantOption: VariantItems[]
  productVariantDetails: ProductVariantDetails[]
  productAction: string
  productUnit: string
  productTags: []
  productSetting: storeSettingItems[]
  refId: string
  stock?: ProductStockSummary
}

export type ProductType = 'physical' | 'digital' | 'service'
