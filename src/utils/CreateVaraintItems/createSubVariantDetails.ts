import { ref } from 'vue'
import { createSubVariantDetailsItem } from './createSubVariantDetailsItem'

export function createSubVariantDetails(subVariantItems: any[], prodcutVariantDetailsProp: any[], onEdit: boolean, store: any) {
  const subVariantDetails = ref<Record<string, any>>({});
  subVariantItems.forEach((item: any, index: any) => {
    subVariantDetails.value[index] = createSubVariantDetailsItem(item, index, onEdit, store);
  });
  return subVariantDetails.value;
}