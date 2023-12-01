export interface ProductImage {
  id: string
  image_url: string
}

export interface ProductVariantItem {
  name: string
  variantSKU: string
  description: string
  variantPrice: number
  variantImage: {
    id: string
    imageurl: string
  }[]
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
  metaData: {}
}
