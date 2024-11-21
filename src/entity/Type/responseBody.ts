import type { SettingItems } from './Product/SettingItems'

export type respGetProductList = {
  id: string
  name: string
  type: string
  code: string
  description: string
  tags: string[]
  unit: string
  price: number
  barcode: string
  stock: string
  images: respImages[]
  variant: respVariant[]
  variant_option: respVariantOption[]
  customer_inputs: SettingItems[]
  created_at: string
  updated_at: string
  ref_id: string
  sku_running_number: number
}

export type respImages = {
  id: string
  image_url: string
  images_index: number
}

export type respVariant = {
  id: string
  name: string
  sku: string
  price: number
  images: respImages[] | []
  barcode: string
  stock: number
  available: boolean
  variant_combination: respVariantCombination[]
}

export type respVariantCombination = {
  key: string
  value: string
}

export type respVariantOption = {
  key: string
  value: string[]
}
