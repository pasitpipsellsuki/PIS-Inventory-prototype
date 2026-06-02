import type { StockLocation } from '@/entity/Type/Product/StockLocation'
import type { Product } from '@/entity/Type/Product/Product'

export interface StockBreakdownState {
  open: boolean
  loading: boolean
  error: string | null
  locations: StockLocation[]
  dataAsOf: string | null
  currentProduct: Product | null
}
