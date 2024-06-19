<template >
  <div class="toast-container" v-show="isOpenToast">
    <div class="toast-body">
      <div class="toast-body-content">
        <ssk-icon name="solid-exclamation-circle" size="lg"></ssk-icon>
        <ssk-text class="toast-title" color="#1F2937" size="md" v-if="!isError">บันทึกข้อมูลสินค้า /
          บริการใหม่สำเร็จ</ssk-text>
        <ssk-text class="toast-title" color="red" size="md" v-else>บันทึกข้อมูลสินค้า / บริการใหม่ไม่สำเร็จ</ssk-text>
      </div>


    </div>
  </div>
</template>

<script setup lang="ts">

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
}

.toast-body {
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

.toast-body-content {
  display: flex;
  align-items: center;
  gap: var(--space-16x, 16px);
}
</style>