export interface ProductImage {
  id: string
  image_url: string
}

export interface ProductRequestBody {
  name: string
  code: string
  description: string
  price: string
  categoryId: string
  sku: string
  images: ProductImage[]
  metaData: {}
}
