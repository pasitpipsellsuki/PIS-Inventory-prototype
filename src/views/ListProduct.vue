<template>
  <section>
    <div>
      <CenterContainer>
        <ProductTableHeader />
        <ProductTableFilter />
        <ProductTableContent />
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
import CenterContainer from '../components/basecomponents/CenterContainer.vue'
import ProductTableHeader from '@/components/products/ProductList/ProductTableHeader.vue'
import ProductTableFilter from '@/components/products/ProductList/ProductTableFilter.vue'
import ProductTableContent from '@/components/products/ProductList/ProductTableContent.vue'
import ProductTablePagination from '@/components/products/ProductList/ProductTablePagination.vue'
import { useAddProduct } from '@/stores/AddProduct/AddProductModule'
import AddProductToast from '@/components/toast/AddProductToast.vue'
import DeleteProductToast from '@/components/toast/DeleteProductToast.vue'
import EditProductToast from '@/components/toast/editProductToast.vue'
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { onMounted } from 'vue'
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'
import { usePermission } from '@/stores/roleAndPermission/PermissionModule'


const storeAddProduct = useAddProduct()
const storeProductOnEdit = useEditProduct()
const storeProductList = useProductList()
const storePermission = usePermission()

async function init() {
  try {
    await storePermission.checkPermission(PermissionListEnum.VIEW)
    await storeProductList.getProductItem(storeProductList.productFilter)

  } catch (e: any) {
    if (e.message !== 'canceled') {
      throw e
    }
  }
}

onMounted(() => {
  init()
})
</script>
