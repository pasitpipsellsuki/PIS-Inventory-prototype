import type { Product } from '@/entity/Type/Product/Product'
import type { ProductItemParams } from '../Product/ProductItemParams'

export interface ListProductState {
  productItem: Product[]
  productItemById: Product
  productItemTotal: number
  productFilter: ProductItemParams
  currentPage: number
  isOpenToastDeleteProduct: boolean
  isToastErrorDeleteProduct: boolean
  isLoadingProduct: boolean
}
