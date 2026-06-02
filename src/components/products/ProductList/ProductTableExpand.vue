<template>
  <ssk-table-row id="ssk-table-row-id" padding="8xl" borderBottom="none">
    <ssk-dynamic-table height="100%" :columnsWidth="columnWidth" :backgroundColor="backgroundColor"
      :stripedBackgroundColor="backgroundColor">
      <template v-for="(itemInExpanderRow, variantIndex) in productVariantDetails"
        :key="`${rowKey}-variant-${variantIndex}`">

        <!-- expand  -->
        <ssk-table-cell align="center" class="col-cell-expand">
          <div class="expand-cell"></div>
        </ssk-table-cell>

        <!-- name -->
        <ssk-table-cell align="left">
          <div class="product-name-container">
            <section class="image-container product-name-image">
              <img :src="itemInExpanderRow.images[0]?.image_url
                ? mapFilePathToFullURL(itemInExpanderRow.images[0].image_url)
                : '/UploadImage.png'
                " alt="Product" class="fit-image" />
            </section>
            <section class="product-detail-container">
              <ssk-text color="gray.800">
                {{ itemInExpanderRow.name }}
              </ssk-text>
            </section>
          </div>
        </ssk-table-cell>

        <!-- sku -->
        <ssk-table-cell align="left">
          <ssk-text color="gray">
            {{ itemInExpanderRow.sku }}
          </ssk-text>
        </ssk-table-cell>

        <!-- price -->
        <ssk-table-cell align="left">
          <ssk-text color="gray.800">
            <span style="color: #6b7280">฿</span>
            {{ formatNumberWithComma(convertNumberToString(itemInExpanderRow.price)) }}
          </ssk-text>
        </ssk-table-cell>

        <!-- stock (spacer — keeps columns aligned when the stock column is shown) -->
        <ssk-table-cell v-if="isAllowedViewStock" />

        <!-- product type -->
        <ssk-table-cell />

        <!-- latest update -->
        <ssk-table-cell />

        <!-- kebab -->
        <ssk-table-cell />
      </template>
    </ssk-dynamic-table>
  </ssk-table-row>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'
import { convertNumberToString, formatNumberWithComma } from '@/utils/productTable'
import type { ProductVariantDetails } from '@/entity/Type/Product/ProductVariantDetails'
import { usePermission } from '@/stores/roleAndPermission/PermissionModule'
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'

const backgroundColor = "#F9FAFB"

const storePermission = usePermission()
const isAllowedViewStock = computed(() => {
  return !!storePermission.GET_PERMISSION(PermissionListEnum.VIEW_STOCK)
})

defineProps<{
  productVariantDetails: ProductVariantDetails[]
  rowKey: string
  columnWidth: string[]
}>()
</script>

<style scoped>
.fit-image {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  color: #1f2937;
}

.expand-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.product-name-container {
  display: flex;
  gap: 16px;
  align-items: center;
  width: 100%;
}

.image-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.expanded-image-container {
  gap: 2px;
  justify-content: flex-start;
  flex-shrink: 0;
}

.product-code-column {
  color: #6b7280;
  display: flex;
}

.productPrice {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  padding: 0px 24px;
}

.expanded-product-name {
  color: #1f2937;
}

.expanded-product-name-row {
  align-items: center;
}


ssk-table-cell {
  --table-padding: 16px;
}

.col-cell-expand {
  --table-padding: 16px 24px;
}

.col-cell-product-type {
  --table-padding: 8px 24px;
}
</style>
