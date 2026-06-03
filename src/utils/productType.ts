import type { Product } from '@/entity/Type/Product/Product'

export function isPhysicalProduct(product: Pick<Product, 'productType'>): boolean {
  return product.productType === 'physical'
}
