<template>
  <section>
    <div class="main-container">
      <CenterContainer Width="1274px">

        <ProductTableHeader/>

        <ProductTableFilter/>
    
        <ProductTableContant/>
   
        <ProductTablePagination/>
   
      </CenterContainer>
    </div>
  </section>
</template>

<script setup lang="ts">
import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import ProductTableHeader from '@/components/products/ProductList/ProductTableHeader.vue';
import ProductTableFilter from '@/components/products/ProductList/ProductTableFilter.vue';
import ProductTableContant from '@/components/products/ProductList/ProductTableContant.vue';
import ProductTablePagination from '@/components/products/ProductList/ProductTablePagination.vue';

</script>

<style scoped>
.main-container{
  margin: 40px 24px;
}
</style>