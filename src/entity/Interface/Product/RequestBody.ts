export interface ProductImage {
  id: string
  image_url: string
}

export interface ProductVariantItem {
  name: string
  sku: string
  description: string
  price: number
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
  price: number
  categoryId: string
  sku: string
  images: ProductImage[]
  variant: ProductVariantItem[]
  variant_option: VariantItems[]
  metaData: {}
}
