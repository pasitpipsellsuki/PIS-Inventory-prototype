<template>
    <div class="center-container" :style="{ overflow: centerOverflow, width: Width, height: Height }">
      <div class="inner-box" :style="{ margin: BoxMargin, padding: BoxPadding}">
        <slot></slot>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
    const centerOverflow = "none";
    const { Width, Height, BoxMargin, BoxPadding } = defineProps(['Width','Height','BoxMargin','BoxPadding']);
  </script>
  
  <style scoped>
  .center-container {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .inner-box {
    z-index: 1;
    background: white;
    width: 100%;
    max-width: 100%;
    border: 1px solid #E5E7EB;
    border-radius: 8px;

  }
  </style>
  