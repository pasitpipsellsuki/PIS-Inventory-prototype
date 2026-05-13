<script setup lang="ts">
import { onUnmounted } from 'vue';
import '@sellsuki-org/sellsuki-components';
import '@sellsuki-org/sellsuki-components/style.css';
import { RouterView } from 'vue-router';

import { useCounterStore } from '@/stores/ProductList/counter';
import { cleanupTheme } from '@/composable/theme';

const counter = useCounterStore();

onUnmounted(() => {
  cleanupTheme();
});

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
