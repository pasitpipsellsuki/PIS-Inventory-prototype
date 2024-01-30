<script setup lang="ts">
import 'sellsuki-components';
import 'sellsuki-components/style.css';

import { RouterView } from 'vue-router';
</script>

<template>
  <ssk-theme-provider>
    <ssk-i18n-provider>
      <RouterView />
    </ssk-i18n-provider>
  </ssk-theme-provider>
</template>
