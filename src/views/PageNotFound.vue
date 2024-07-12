<template>
  <section class="flex-justify-center container">
    <ssk-text size="4xl" style="color: #1F2937;">
      <p style="font-weight: 500;">ไม่พบหน้าที่ต้องการ</p>
    </ssk-text>
    <ssk-text size="2xl" style="color: #1F2937;">ไม่พบหน้าที่คุณค้นหา กรุณาตรวจสอบ URL หรือกลับไปยังหน้าหลัก</ssk-text>
    <div class="btn-to-productlist" @click="navigateToProductList">
      <ssk-icon name="solid-chevron-left" Size="lg" themecolor="primary" />
      <ssk-text>
        <p style="color: #32A9FF; font-size: 24px;"> กลับไป สินค้าของฉัน </p>
      </ssk-text>
    </div>
  </section>
</template>

<script setup lang="ts">
import router from '@/router';
import { useIframe } from "@/stores/Iframe/Iframe"
const storeIframe = useIframe();

function navigateToProductList() {
  router.push({ path: '/product-list', query: { ref_id: storeIframe.refId } });
}


</script>

<style scoped>
.container {
  flex-direction: column;
  height: 100dvh;
  gap: 16px;
}

.btn-to-productlist {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 8px;
  padding: 8px;
}
</style>