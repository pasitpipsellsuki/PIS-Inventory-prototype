<template>
  <div class="table-header-container">

    <div class="left-container">
      <div class="topic-container">
        <p class="topic-text">สินค้าของฉัน</p>
        <!-- <BadgeBaseComponent :BadgeText="numberOfItems + badgeText" /> -->
      </div>

      <p class="sub-topic-text">รายการสินค้าและบริการทั้งหมดของฉัน</p>
    </div>

    <div class="right-container">
      <ssk-button @click="navigateToAddProduct" themeColor="secondary">
        <ssk-icon name="solid-plus-small"></ssk-icon>
        เพิ่มสินค้า
      </ssk-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import { computed } from 'vue'
import BadgeBaseComponent from "../../basecomponents/BadgeBaseComponent.vue"
import { useProductList } from '@/stores/ProductList/ProductListModule';
import { generateRandomProductCodeString } from "@/utils/generateRandomProductCode"
import { useIframe } from '@/stores/Iframe/Iframe';

import type { RouterQueryPath } from '@/entity/Type/queryString/RouterQuery'

const router = useRouter();
const route = useRoute();
const storeIframe = useIframe();

const productStore = useProductList()
const numberOfItems = computed(() => {
  return productStore.productItemTotal;
});
const badgeText = " รายการ"

function navigateToAddProduct() {
  //@TODO reset the state edit value make independent component 
  productStore.productItemById.productName = ''
  productStore.productItemById.productDescription = ''
  productStore.productItemById.productCode = generateRandomProductCodeString(16)
  productStore.productItemById.productImage = [{ id_index: 0, id: 1, content: 'add-image-template', image_url: '' }]
  productStore.productItemById.productPrice = ''
  productStore.productItemById.productVariantOption = [{ _id: '', variant: '', subVariant: [], isErr: false }]
  productStore.productItemById.productVariantDetails = ['']

  const { appName, pageAddProduct } = storeIframe
  if (appName) {
    const url = new URL(pageAddProduct as string)
    const data = {
      topic: 'pis.product.redirect',
      sender: 'pis.product',
      payload: { origin: url.origin, path: url.pathname }
    }
    window.parent.postMessage(JSON.stringify(data), '*');
    return
  }

  const route: RouterQueryPath = { path: '/select-product-type' };
  if (storeIframe.refId) route.query = { ref_id: storeIframe.refId };
  router.push(route);

}


</script>

<style scoped>
.table-header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex: 1 0 0;
  align-self: stretch;
  padding: 24px;

  height: 116px;

  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

.topic-text {
  font-family: DB HeaventRounded;
  font-size: 36px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  margin-right: 8px;
}

.sub-topic-text {
  color: var(--color-text-secondary, #6B7280);

  font-family: DB HeaventRounded;
  font-size: 28px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  /* 28px */
}

.topic-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>