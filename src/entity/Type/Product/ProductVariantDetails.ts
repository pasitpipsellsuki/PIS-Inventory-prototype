export type ProductVariantDetails = {
  id: string
  name: string
  sku: string
  price: number
  images: [
    {
      id: string
      image_url: string
      images_index: number
    }
  ]
  barcode: string
  stock: number
  available: boolean
  variant_combination: { key: string; value: string }[]
  isFromDB: boolean
}
