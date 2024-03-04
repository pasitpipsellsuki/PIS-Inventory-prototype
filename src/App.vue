<script setup lang="ts">
import 'sellsuki-components';
import 'sellsuki-components/style.css';
import { RouterView } from 'vue-router';

import { useCounterStore } from '@/stores/ProductList/counter';

const counter = useCounterStore();

const closeDropdown = () => {
  const items = document.querySelector('.items') as HTMLElement
  console.log('closeDropdownAddVaraint',items)

  if (items) items.style.display = 'none'
}

const closeDropdownAddVaraint = () => {
  const items = document.querySelector('.items') as HTMLElement
  console.log('closeDropdownAddVaraint',items)
  if (items) items.style.display = 'none'
}

function handlerPage() {
  closeDropdownAddVaraint()
  if (counter.count > 0) {
    closeDropdown()
  }
  counter.increment()
}
</script>

<template >
  <ssk-theme-provider>
    <ssk-i18n-provider>
      <RouterView @click="handlerPage" />
    </ssk-i18n-provider>
  </ssk-theme-provider>
</template>
