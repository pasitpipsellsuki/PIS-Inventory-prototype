import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant'

export function useVariantImages() {
  
  function updateVariantImages(storeProduct:ProductVariantItem[],imageId: string) {
    for (const variant of Object.values(storeProduct)) {
      if (imageId === variant.images[0].id) {
        variant.images[0].id = ''
        variant.images[0].image_url = ''
      }
    }
  }

  return {
    updateVariantImages
  }
}
