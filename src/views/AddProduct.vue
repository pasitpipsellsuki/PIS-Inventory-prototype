<script setup lang="ts">
import ProductImages from '@/components/products/ProductImages.vue'
import ProductInfo from '@/components/products/ProductInfo.vue'
import ProductCat from '@/components/products/ProductCat.vue'
import ProductPrice from '@/components/products/ProductPrice.vue'
import ProductMulti from '@/components/products/ProductMulti/ProductMulti.vue'
import ProductSubmit from '@/components/products/ProductSubmit.vue'
</script>

<template>
  <section>
    <div class="page-title">เพิ่มสินค้า</div>

    <product-images></product-images>
    <product-info></product-info>
    <product-cat></product-cat>
    <product-price></product-price>
    <product-multi></product-multi>
    <product-submit></product-submit>
  </section>
</template>

<style>
.page-title {
  font-family: DB HeaventRounded;
  font-size: 44px;
  font-weight: 500;
  line-height: 44px;
  letter-spacing: 0em;
  text-align: left;
}
</style>
