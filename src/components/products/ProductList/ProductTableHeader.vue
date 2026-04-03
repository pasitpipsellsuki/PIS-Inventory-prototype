<template>
  <div class="table-header-container">
    <div class="left-container">
      <div class="topic-container">
        <p class="topic-text">สินค้าของฉัน</p>
      </div>

      <p class="sub-topic-text">รายการสินค้าและบริการทั้งหมดของฉัน</p>
    </div>

    <div class="right-container">
      <ssk-button @click="navigateToAddProduct" :themeColor="theme.buttonSSK" :disabled="!isAollowedCreate">
        <ssk-icon name="solid-plus-small"></ssk-icon>
        เพิ่มสินค้า
      </ssk-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { computed } from 'vue'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { generateRandomProductCodeString } from '@/utils/generateRandomProductCode'
import { useIframe } from '@/stores/Iframe/Iframe'

import { usePermission } from '@/stores/roleAndPermission/PermissionModule'
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'
import { useTheme } from '@/stores/Iframe/theme'

const router = useRouter()
const storeIframe = useIframe()
const { theme } = useTheme()

const productStore = useProductList()
const permissionStore = usePermission()


const isAollowedCreate = computed(() => permissionStore.GET_PERMISSION(PermissionListEnum.CREATE))


function navigateToAddProduct() {
  //@TODO reset the state edit value make independent component
  productStore.productItemById.productName = ''
  productStore.productItemById.productDescription = ''
  productStore.productItemById.productCode = generateRandomProductCodeString(16)
  productStore.productItemById.productImage = [
    {
      id_index: 0, id: "1", content: 'add-image-template', image_url: '',
      rawPath: ''
    }
  ]
  productStore.productItemById.productPrice = ''
  productStore.productItemById.productVariantOption = [
    { _id: '', variant: '', subVariant: [], isErr: false }
  ]
  productStore.productItemById.productVariantDetails = []

  const { appName, pageAddProduct } = storeIframe
  if (appName) {
    const url = new URL(pageAddProduct as string)
    const data = {
      topic: 'pis.product.redirect',
      sender: 'pis.product',
      payload: { origin: url.origin, path: url.pathname }
    }
    window.parent.postMessage(JSON.stringify(data), '*')
    return
  }

  router.push({ path: '/select-product-type', query: { ref_id: storeIframe.refId } })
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

  border-bottom: 1px solid var(--color-stroke-divider, #e5e7eb);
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
  color: var(--color-text-secondary, #6b7280);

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
