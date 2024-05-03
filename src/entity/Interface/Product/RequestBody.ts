export interface ProductImage {
  id: string
  image_url: string
}

export interface ProductVariantItem {
  name: string
  sku: string
  price: any
  images: {
    id: string
    image_url: string
  }[]
}
export interface VariantItems {
  key: string
  values: string[]
  type: string
}

export interface ProductRequestBody {
  name: string
  code: string
  description: string
  tag: string[]
  unit: string
  price: number
  categoryId: string
  sku: string
  stock: string
  barcode: string
  images: ProductImage[]
  variant: ProductVariantItem[]
  variant_option: VariantItems[]
  delivery_method: string
  customer_inputs: any[]
  metaData: {}
  type: string
  company_id: string
  store_id: string
  sku_running_number: number
}
