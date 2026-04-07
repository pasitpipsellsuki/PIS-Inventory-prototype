<script setup lang="ts">
import 'sellsuki-components';
import 'sellsuki-components/style.css';
import { RouterView } from 'vue-router';

import { useCounterStore } from '@/stores/ProductList/counter';
import { useTheme } from '@/composable/theme';
import { WHITE_LIST_ARRAY } from './utils/constants';

const counter = useCounterStore();

const closeDropdown = () => {
  const items = document.querySelector('.items') as HTMLElement

  if (items) items.style.display = 'none'
}

function handlerPage() {
  if (counter.count > 0) {
    closeDropdown()
  }
  counter.increment()
}

useTheme(WHITE_LIST_ARRAY)
</script>

<template>
  <ssk-theme-provider>
    <ssk-i18n-provider>
      <ssk-toast-provider>
        <RouterView @click="handlerPage" />
      </ssk-toast-provider>
    </ssk-i18n-provider>
  </ssk-theme-provider>
</template>
