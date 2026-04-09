<template>
  <div class="table-header-container">
    <section class="left-container">
      <div class="topic-container">
        <ssk-text size="2xl" fontWeight="medium" color="gray.800">
          {{ textProductList.header.title }}
        </ssk-text>
        <ssk-text size="xl" color="gray">
          {{ textProductList.header.subTitle }}
        </ssk-text>
      </div>
    </section>

    <section class="right-container">
      <button v-on:click="mockThemeUpdate()">mock theme</button>
      <ssk-button @click="navigateToAddProduct" :themeColor="themeColorMain" :disabled="!isAollowedCreate">
        <ssk-icon name="solid-plus-small"></ssk-icon>
        <ssk-text color="white">
          {{ textProductList.AddProductButton }}
        </ssk-text>
      </ssk-button>
    </section>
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
import { mockThemeUpdate, useTheme } from '@/composable/theme'
import textProductList from '@/locales/product-table-list.json'

const router = useRouter()
const storeIframe = useIframe()
const { themeColorMain } = useTheme()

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

.topic-container {
  display: flex;
  flex-direction: column;
}
</style>
