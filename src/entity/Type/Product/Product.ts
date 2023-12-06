import type { Item } from '@/entity/Type/Product/ProductItem'


export type Product = {
  id: string;
  productImage: Item;
  productName: string;
  productCode: string;
  productSKU: string;
  productDescription: string
  productPrice: string;
  productDate: string;
  productAction: string;
};