<template>
  <section>
    <div>
      <CenterContainer>
        <ProductTableHeader />
        <ProductTableFilter />
        <ProductTableContant />
        <ProductTablePagination />
        <AddProductToast :isOpenToast="storeAddProduct.isOpenToastAddProduct" />
        <EditProductToast :isOpenToast="storeProductOnEdit.isOpenToastEditProduct" />
      </CenterContainer>

    </div>
  </section>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import ProductTableHeader from '@/components/products/ProductList/ProductTableHeader.vue';
import ProductTableFilter from '@/components/products/ProductList/ProductTableFilter.vue';
import ProductTableContant from '@/components/products/ProductList/ProductTableContent.vue';
import ProductTablePagination from '@/components/products/ProductList/ProductTablePagination.vue';
import { useIframe } from "@/stores/Iframe/Iframe"
import { useAddProduct } from '@/stores/AddProduct/AddProductModule';
import AddProductToast from '@/components/toast/AddProductToast.vue';
import EditProductToast from '@/components/toast/editProductToast.vue';
import { useEditProduct } from '@/stores/EditProduct/EditProductModule';

const route = useRoute()
const storeIframe = useIframe();

const { app_name, companyId, storeId, page_add_product, page_my_product } = route.query
if (app_name) storeIframe.SET_APP_NAME(app_name as string)
if (companyId) storeIframe.setCompanyId(companyId as string)
if (storeId) storeIframe.setStoreId(storeId as string)
if (page_add_product) storeIframe.setPageAddProduct(page_add_product as string)
if (page_my_product) storeIframe.setPageMyProduct(page_my_product as string)

const storeAddProduct = useAddProduct();
const storeProductOnEdit = useEditProduct();

</script>