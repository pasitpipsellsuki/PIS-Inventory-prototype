export interface ReqProductImage {
  id: string
  image_url: string
}

export interface ReqProductVariantItem {
  name: string
  sku: string
  price: any
  images: {
    id: string
    image_url: string
  }[]
}
export interface ReqVariantItems {
  key: string
  values: string[]
}

export interface ReqProductRequestBody {
  name: string
  code: string
  description: string
  tag: string[]
  unit: string
  price: number
  categoryId: string
  sku: string
  stock: number
  barcode: string
  images: ReqProductImage[]
  variant: ReqProductVariantItem[]
  variant_option: ReqVariantItems[]
  delivery_method: string
  customer_inputs: any[]
  metaData: {}
  type: string
  ref_id: string
  sku_running_number: number
}
