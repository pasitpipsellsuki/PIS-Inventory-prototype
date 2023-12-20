export function createSubVariantDetailsItem(item: any, index: any, onEdit: boolean, store: any) {
  return {
    name: item.name,
    sku: onEdit ? item.sku : store.productCode + `-${index + 1}`,
    description: '',
    price: onEdit ? item.price : '',
    images: [
      {
        id: '',
        image_url: '',
      }
    ],
  };
}