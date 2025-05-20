<template>
  <div class="toast-container" v-show="isOpenToast">
    <div class="toast-body">
      <div class="toast-body-content">
        <div v-if="!isError">
          <ssk-icon name="outline-check-circle" color="success" size="lg"></ssk-icon>
          <ssk-text class="toast-title" color="#6B7280" size="md">
            <span style="font-weight: 500; color: #1F2937;"> {{ successMessage.mainMsg }} </span>
            {{ successMessage.subMsg }}
          </ssk-text>
        </div>
        <div v-else>
          <ssk-icon name="outline-exclamation-circle" color="red" size="lg"></ssk-icon>
          <ssk-text class="toast-title" color="#6B7280" size="md">
            <span style="font-weight: 500; color: #1F2937;">{{ errorMessage.mainMsg }}</span>
            {{ errorMessage.subMsg }}
          </ssk-text>
        </div>
      </div>


    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useToast } from '@/stores/Toast/ToastModule'

import type { MessageToastProduct } from '@/entity/Type/toast/editToast'

const toastStore = useToast()
const successMessage = computed<MessageToastProduct>(() => toastStore.addProduct.successMessage)
const errorMessage = computed<MessageToastProduct>(() => toastStore.addProduct.errorMessage)

const { isOpenToast, isError } = defineProps({
  isOpenToast: {
    type: Boolean,
    default: true,
  },
  isError: {
    type: Boolean,
    default: false
  }
});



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
  align-items: flex-start;

  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);

  box-shadow: 0px 0px 8px 0px rgba(17, 24, 39, 0.08), 0px 0px 10px 0px rgba(17, 24, 39, 0.07), 0px 0px 11px 0px rgba(17, 24, 39, 0.03), 0px 0px 12px 0px rgba(17, 24, 39, 0.00), 0px 0px 13px 0px rgba(17, 24, 39, 0.00);
}

.toast-body-content>div {
  display: flex;
  align-items: center;
  gap: var(--space-16x, 16px);
}
</style>