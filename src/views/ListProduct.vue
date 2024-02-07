<template>
  <section @click="handlerPage">
    <div>
      <CenterContainer>
        <ProductTableHeader />
        <ProductTableFilter />
        <ProductTableContant />
        <ProductTablePagination />
      </CenterContainer>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores/ProductList/counter';

import CenterContainer from '../components/basecomponents/CenterContainer.vue';
import ProductTableHeader from '@/components/products/ProductList/ProductTableHeader.vue';
import ProductTableFilter from '@/components/products/ProductList/ProductTableFilter.vue';
import ProductTableContant from '@/components/products/ProductList/ProductTableContent.vue';
import ProductTablePagination from '@/components/products/ProductList/ProductTablePagination.vue';

const counter = useCounterStore();

const closeDropdown = () => {
  const items = document.querySelector('.items') as HTMLElement
  items.style.display = 'none'
}

function handlerPage() {
  if (counter.count > 0) {
    closeDropdown()
  }
  counter.increment()
}
</script>