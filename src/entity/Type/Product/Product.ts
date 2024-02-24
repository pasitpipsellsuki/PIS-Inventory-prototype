import type { Item } from '@/entity/Type/Product/ProductItem'
import type { VariantItems } from '@/entity/Type/Product/VariantItems'

export type Product = {
  id: string
  productImage: Item[]
  productName: string
  productCode: string
  productDescription: string
  productPrice: string
  productType: string
  productDate: string
  productVariantOption: VariantItems[]
  productVariantDetails: any
  productAction: string
  productUnit: string
  productTags: []
  productSetting: any[]
  deliveryMethod: string
}
