export type ProductVariantItem = {
  name: string
  sku: string
  barcode: string
  description: string
  price: any
  stock: string
  images: {
    id: string
    image_url: string
  }[]
}
