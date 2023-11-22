import { defineStore } from 'pinia';
import { ProductListProvider } from './ProductListProvider';

export const useProductList = defineStore('productlist', {
  state: () => ({
    productItem: [],
    productItemTotal: 10,
  }),
  actions: {
    async getProductItem(params : any) {
      const query : any = {
        offset: params.offset,
        limit: params.limit,
      };

      try {
        const resp = await ProductListProvider.getProduct(query);

        const results = resp.data.results.map((item :any) => ({
          id: item.id,
          productImage: item.productImage,
          productName: item.productName,
          productCode: item.productCode,
          productSKUL: item.productSKUL,
          productPrice: item.productPrice,
          productDate: item.productData,

        }));

        this.SET_PRODUCT_ITEM(results);
        // this.SET_PRODUCT_ITEM_TOTAL(resp.data.total);
        console.log(resp.data.total);
      } catch (err) {
        throw new Error(`get product item failed: ${err}`);
      }
    },
    SET_PRODUCT_ITEM(data : any) {
      this.productItem = data;
    },
    SET_PRODUCT_ITEM_TOTAL(data : number) {
      this.productItemTotal = data;
    }

  }

})