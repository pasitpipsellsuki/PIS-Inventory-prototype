<template>
  <ssk-table-row id="ssk-table-row-id" padding="8xl" borderBottom="none">
    <ssk-dynamic-table height="100%" :columnsWidth="columnWidth" :backgroundColor="backgroundColor"
      :stripedBackgroundColor="backgroundColor">
      <template v-for="(itemInExpanderRow, variantIndex) in productVariantDetails"
        :key="`${rowKey}-variant-${variantIndex}`">
        <ssk-table-cell align="center">
          <div class="expand-cell"></div>
        </ssk-table-cell>

        <ssk-table-cell align="left">
          <div class="product-name-container expanded-product-name-row">
            <div class="image-container expanded-image-container">
              <img :src="itemInExpanderRow.images[0]?.image_url
                ? mapFilePathToFullURL(itemInExpanderRow.images[0].image_url)
                : '/UploadImage.png'
                " alt="Product" class="fit-image" />
            </div>
            <div class="expanded-product-name">
              {{ itemInExpanderRow.name }}
            </div>
          </div>
        </ssk-table-cell>

        <ssk-table-cell align="left">
          <div class="product-code-column">
            <span>{{ itemInExpanderRow.sku }}</span>
          </div>
        </ssk-table-cell>

        <ssk-table-cell align="left">
          <div class="productPrice">
            <ssk-text color="background.900"><span style="color: #6b7280">฿</span>
              {{ formatNumberWithComma(convertNumberToString(itemInExpanderRow.price)) }}</ssk-text>
          </div>
        </ssk-table-cell>

        <ssk-table-cell align="center">
          <div class="expanded-row-placeholder"></div>
        </ssk-table-cell>

        <ssk-table-cell align="left">
          <div class="expanded-row-placeholder"></div>
        </ssk-table-cell>

        <ssk-table-cell align="right">
          <div class="expanded-row-placeholder"></div>
        </ssk-table-cell>
      </template>
    </ssk-dynamic-table>
  </ssk-table-row>
</template>

<script setup lang="ts">
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'
import { convertNumberToString, formatNumberWithComma } from '@/utils/productTable'
import type { ProductVariantDetails } from '@/entity/Type/Product/ProductVariantDetails'

const backgroundColor = "#F9FAFB"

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
  gap: 8px;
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

.expanded-row-placeholder {
  min-height: 48px;
  width: 100%;
}
</style>
