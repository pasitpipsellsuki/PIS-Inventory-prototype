<script setup lang="ts">
import '../node_modules/sellsuki-components/dist/sellsuki-components.js'
import '../node_modules/sellsuki-components/dist/style.css'

import { RouterView } from 'vue-router'
</script>

<template>
  <ssk-theme-provider>
    <ssk-i18n-provider>
      <RouterView />
    </ssk-i18n-provider>
  </ssk-theme-provider>
</template>
