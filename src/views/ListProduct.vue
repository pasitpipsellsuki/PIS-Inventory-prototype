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
          :is-error="storeProductOnEdit.isToastEditProductError" />
        <DeleteProductToast :isOpenToast="storeProductList.isOpenToastDeleteProduct"
          :is-error="storeProductList.isToastErrorDeleteProduct" />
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
import AddProductToast from '@/components/toast/DeleteProductToast.vue';
import DeleteProductToast from '@/components/toast/DeleteProductToast.vue';
import EditProductToast from '@/components/toast/editProductToast.vue';
import { useEditProduct } from '@/stores/EditProduct/EditProductModule';
import { useProductList } from '@/stores/ProductList/ProductListModule';

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();
const storeProductList = useProductList()
</script>