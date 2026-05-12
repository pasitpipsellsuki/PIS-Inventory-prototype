export type ProductVariantItem = {
  name: string
  sku: string
  barcode: string
  price: any
  stock: string
  images: {
    id: string
    image_url: string
  }[]
  skuError: boolean
  skuErrorlengthLessThan2: boolean
  skuErrorlengthMoreThan30: boolean
  skuErroridenticalProductCode: boolean
  skuErroridenticalProductCodeInTable: boolean
  priceError: boolean
  priceExceedError: boolean
  variant_combination: { key: string; value: string }[]
  isFromDB: boolean
  available: boolean
}
