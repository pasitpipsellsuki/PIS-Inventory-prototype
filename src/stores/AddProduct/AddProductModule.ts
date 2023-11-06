
import { defineStore } from 'pinia';

export const useAddProduct = defineStore('add-product', {
    state: () => ({
        productName: '',
        productCode: '',
        productDescription: '',
        productPrice: '',

      }),
      actions: {
        SET_PRODUCT_NAME(value: string){
          this.productName = value;
        },
        SET_PRODUCT_CODE(value: string){
          this.productCode = value;
        },
        SET_PRODUCT_DESCRIPTION(value: string){
          this.productDescription = value;
        },
        SET_PRODUCT_PRICE(value: string) {
          this.productPrice = value;
        },
      },
});

