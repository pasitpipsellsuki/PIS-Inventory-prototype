import { defineStore } from 'pinia';
import { ProductListProvider } from './ProductListProvider';
import type { Product } from "../../entity//Type/Product/Product"
import type { ProductItemParams } from "../../entity/Interface/Product/ProductItemParams"

export const useProductList = defineStore('productlist', {
  state: () => ({
    productItem: [] as Product[],
    productItemTotal: 0,
    productFilter: {offset: 0,
      limit: 10,
      sortDir: '',
      sortBy: '',
      keyword: '',
      updated_at: '',},
    currentPage: 1
  }),
  actions: {
    async getProductItem(params : ProductItemParams) {
      const query : any = {
        offset: params.offset,
        limit: params.limit,
        sort_dir: params.sortDir,
        sort_by: params.sortBy,
        keyword: params.keyword,
        updated_at: params.updated_at
      };
    
      try {
        const resp = await ProductListProvider.getProduct(query);
       
        const results = resp.data.results.map((item :any) => ({
          id: item.id,
          productImage: item.images.length > 0 ? item.images[0].image_url : "",
          productName: item.name,
          productCode: item.code,
          productSKU: '',
          productPrice: item.price,
          productDate: item.created_at,
        }));
        console.log(results);
        this.SET_PRODUCT_ITEM(results);
        console.log(this.productItem);
        this.SET_PRODUCT_ITEM_TOTAL(resp.data.total);
      } catch (err) {
        throw new Error(`get product item failed: ${err}`);
      }
    },
    SET_PRODUCT_ITEM(data : any) {
      this.productItem = data;
    },
    SET_PRODUCT_ITEM_TOTAL(data : number) {
      this.productItemTotal = data;
    },
    SET_PRODUCT_FILTER(data : ProductItemParams) {
      this.productFilter = data;
    },
    SET_CURRENT_PAGE(data: number) {
      this.currentPage = data;
    }

  }

})