<template>
  <div class="toast-container" v-show="isOpenToast">
    <div class="toast-body">
      <div class="toast-body-content">
        <div v-if="!isError">
          <ssk-icon name="outline-check-circle" color="success" size="lg"></ssk-icon>
          <ssk-text class="toast-title" color="black, 600" size="md">
            <span style="font-weight: 500;"> {{ successMessage.mainMsg }} </span>
            {{ successMessage.subMsg }}
          </ssk-text>
        </div>
        <div v-else>
          <ssk-icon name="outline-exclamation-circle" color="red" size="lg"></ssk-icon>
          <ssk-text class="toast-title" color="black, 600" size="md">
            <span style="font-weight: 500;">{{ errorMessage.mainMsg }}</span>
            {{ errorMessage.subMsg }}
          </ssk-text>
        </div>
      </div>

      <div class="x-mark-icon">
        <ssk-icon name="solid-x-mark" size="md" color="gray, 500" @click="handleCloseToast"></ssk-icon>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useToast } from '@/stores/Toast/ToastModule'

import type { MessageToastProduct } from '@/entity/Type/toast/editToast'
import { useProductList } from '@/stores/ProductList/ProductListModule'

const toastStore = useToast()
const successMessage = computed<MessageToastProduct>(() => toastStore.deleteProduct.successMessage)
const errorMessage = computed<MessageToastProduct>(() => toastStore.deleteProduct.errorMessage)

const productListStore = useProductList()

const { isOpenToast, isError } = defineProps({
  isOpenToast: {
    type: Boolean,
    required: true
  },
  isError: {
    type: Boolean,
    default: false
  }
})

function handleCloseToast() {
  productListStore.SET_IS_OPEN_TOAST_DELETE_PRODUCT(false)
}
</script>

<style scoped>
.toast-container {
  position: fixed;
  z-index: 10;
  top: 22px;
  width: inherit;

  display: flex;
  justify-content: center;
  padding: 0;

  pointer-events: none;
}

.toast-body {
  pointer-events: auto;

  width: 1040px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);

  box-shadow:
    0px 0px 8px 0px rgba(17, 24, 39, 0.08),
    0px 0px 10px 0px rgba(17, 24, 39, 0.07),
    0px 0px 11px 0px rgba(17, 24, 39, 0.03),
    0px 0px 12px 0px rgba(17, 24, 39, 0),
    0px 0px 13px 0px rgba(17, 24, 39, 0);
}

.toast-body-content>div {
  display: flex;
  align-items: center;
  gap: var(--space-16x, 16px);
}

.x-mark-icon {
  display: flex;
  align-items: center;
  cursor: pointer;
}
</style>
