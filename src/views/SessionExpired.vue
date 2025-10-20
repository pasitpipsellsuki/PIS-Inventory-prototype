<template>
  <section class="flex-justify-center" style="flex-direction: column; height: 100dvh;">
    <ssk-wave-icon iconname="solid-lock-closed" themecolor="gray">
      <ssk-text size="xl" fontWeight="medium" color="gray.800" align="center">{{ sessionExpired.title
      }}</ssk-text>
      <ssk-text size="md" color="gray.500">{{ sessionExpired.message }}</ssk-text>
    </ssk-wave-icon>
  </section>
</template>

<script setup lang="ts">
import sessionExpired from '@/locales/session-expired.json'
</script>
