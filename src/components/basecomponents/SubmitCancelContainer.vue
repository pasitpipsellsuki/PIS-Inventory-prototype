<template>
    <div class="submit-cancel-container" :style="{ overflow: centerOverflow }">
      <div class="inner-box">
        <slot></slot>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
    const centerOverflow = "none";
  </script>
  
  <style scoped>
  .submit-cancel-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 72px;
    width: 1050px;

  }
  
  .inner-box {
    z-index: 1;
    background: white;
    margin: 24px;
    padding: 16px 24px;
    width: 100%;
    max-width: 100%;
    border: 1px solid #E5E7EB;
    border-radius: 8px;

  }
  </style>
  