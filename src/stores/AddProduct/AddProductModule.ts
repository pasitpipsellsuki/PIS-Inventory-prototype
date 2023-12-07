
import { defineStore } from 'pinia';
import { AddProductProvider } from './AddProductProvider';
import type { ProductImage } from '../../entity/Type/Product/ProductImage'
import type { ProductVariantItem } from '@/entity/Type/Product/ProductVariant';
import type { VariantItems } from '../../entity/Type/Product/VariantItems';
export const useAddProduct = defineStore('add-product', {
    state: () => ({
        productName: '',
        productCode: '',
        productDescription: '',
        productPrice: 0,
        productImages:[] as ProductImage[], 
        productMainVariant: [] as VariantItems[],
        productVariant: [] as ProductVariantItem[],
        productItemIdOnEdit: '',
        isFormModeEdit: false,
        isFormModeAdd: false, 
      }),
      actions: {
        async addProduct(body : any){
          try{
            const resp = await AddProductProvider.addProduct(body)
            return resp.data
          }catch (err : any) {
            if (err.response?.data) {
              const message = err.response?.data.error
              throw new Error(`unknown error: ${message}`)
            }
            throw new Error(`unknown error: ${err}`)
          }
        },
        async editProduct(body : any, productId : string){
          try{
            const resp = await AddProductProvider.editProduct(body,productId)
            return resp.data
          }catch (err : any) {
            if (err.response?.data) {
              const message = err.response?.data.error
              throw new Error(`unknown error: ${message}`)
            }
            throw new Error(`unknown error: ${err}`)
          }
        },
        async checkAvailableProductCode(productCode : string){
          try{
            const resp = await AddProductProvider.checkAvailableProductCode(productCode)
            return resp.data
          }catch (err : any) {
            if (err.response?.data) {
              const code = err.response?.data.error_code
              const message = err.response?.data.error
              throw new Error(`unknown error: ${message} code : ${code}`)
            }
            throw new Error(`unknown error: ${err}`)
          }
        },

        async uploadProductImage(productImage : any){
          try{
            const resp = await AddProductProvider.uploadProductImage(productImage)
            this.SET_PRODUCT_IMAGE(resp.data)
            return resp.data
          }catch (err : any) {
            if (err.response?.data) {
              const code = err.response?.data.error_code
              const message = err.response?.data.error
              throw new Error(`unknown error: ${message} code : ${code}`)
            }
            throw new Error(`unknown error: ${err}`)
          }
        },
        SET_PRODUCT_NAME(value: string){
          this.productName = value;
        },
        SET_PRODUCT_CODE(value: string){
          this.productCode = value;
        },
        SET_PRODUCT_DESCRIPTION(value: string){
          this.productDescription = value;
        },
        SET_PRODUCT_PRICE(value: number) {
          this.productPrice = value;
        },
        SET_PRODUCT_IMAGE(value: any) {
          this.productImages.push(value);
        },
        SET_PRODUCT_MAIN_VARIANT(value: any) {
          this.productMainVariant = value;
          console.log(this.productMainVariant,'this productVariant pinia')
        },
        SET_PRODUCT_VARIANT(value: any) {
          this.productVariant = value;
          console.log(this.productVariant,'this productVariant pinia')
        },
        SET_PRODUCT_ITEM_ID_ON_EDIT(value : string) {
          this.productItemIdOnEdit = value;
          console.log(this.productItemIdOnEdit,'this productItemIdOnEdit pinia')
        }
      },
});

