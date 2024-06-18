<template>
  <section>
    <div>
      <CenterContainer>
        <ProductTableHeader />
        <ProductTableFilter />
        <ProductTableContant />
        <ProductTablePagination />
        <AddProductToast :isOpenToast="storeAddProduct.isOpenToastAddProduct" />
        <EditProductToast :isOpenToast="storeProductOnEdit.isOpenToastEditProduct"
          :is-error="storeProductOnEdit.isToastEditProductError"
          :toastErrorMessage="storeProductOnEdit.errMsgToastEditProduct" />
      </CenterContainer>
    </div>
  </section>
</template>

<script setup lang="ts">
import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import ProductTableHeader from '@/components/products/ProductList/ProductTableHeader.vue';
import ProductTableFilter from '@/components/products/ProductList/ProductTableFilter.vue';
import ProductTableContant from '@/components/products/ProductList/ProductTableContent.vue';
import ProductTablePagination from '@/components/products/ProductList/ProductTablePagination.vue';
import { useAddProduct } from '@/stores/AddProduct/AddProductModule';
import AddProductToast from '@/components/toast/AddProductToast.vue';
import EditProductToast from '@/components/toast/editProductToast.vue';
import { useEditProduct } from '@/stores/EditProduct/EditProductModule';

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();
</script>