<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <div class="product-variant-multi-table">
    <!-- Table Section -->
    <div class="variant-table-container">
      <ssk-dynamic-table
        id="table-variant-multiple"
        :columnsWidth="columnWidths"
        stripedBackgroundColor="#F9FAFB">
        <!-- Headers -->
        <template v-for="(header, index) in tableHeaders" :key="`header-${index}`">
          <ssk-header-cell slot="headers" :align="header.align" color="gray">
            <ssk-text v-if="header.label === ''" size="sm" color="gray" fontWeight="medium">
              <div style="width: 100%;"></div>
            </ssk-text>
            <template v-else>
              <ssk-text size="sm" color="gray" fontWeight="medium">{{ header.label }}</ssk-text>
              <ssk-text v-show="header.required" color="error" fontWeight="medium">*</ssk-text>
            </template>
          </ssk-header-cell>
        </template>

        <!-- Data Cells -->
        <template v-for="(item, index) in Object.entries(variants)" :key="index">
          <template v-if="isShowVariant(index)">
            <ssk-table-cell align="center">
              <div class="table-cell-content">
                <div v-if="!onEdit" class="img-container-table-data"
                  @click="handleSelectImage(item, item[1].images[0]?.image_url)">
                  <div class="img-table-data" :style="{
                    'background-image': `url('${item[1].images[0]?.image_url
                      ? mapFilePathToFullURL(item[1].images[0].image_url)
                      : '/UploadImage.png'
                      }')`,
                    'background-repeat': 'no-repeat',
                    'background-size': '100% 100%',
                    'width': '50px',
                    'height': '50px',
                    'position': 'relative',
                  }">
                  </div>
                </div>
                <div v-if="onEdit" class="img-container-table-data"
                  @click="handleSelectImage(item, item[1].images[0]?.image_url)">
                  <div class="img-table-data" :style="{
                    'background-image': `url('${item[1].images[0]?.image_url
                      ? mapFilePathToFullURL(item[1].images[0].image_url)
                      : '/UploadImage.png'
                      }')`,
                    'background-repeat': 'no-repeat',
                    'background-size': '100% 100%',
                    'width': '50px',
                    'height': '50px',
                    'position': 'relative',
                  }">
                  </div>
                </div>
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left">
              <div class="table-cell-content">
                <div id="variant-item-name">{{ item[1].name }}</div>
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left">
              <div class="table-cell-content">
                <input class="table-data-sku-input"
                  :class="{ 'table-data-sku-input-on-error': item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthMoreThan30 || item[1].skuErroridenticalProductCode || item[1].skuErroridenticalProductCodeInTable }"
                  placeholder="กรอกรหัส SKU" v-model="item[1].sku" @input="onValidateSku(item)"
                  @blur="onValidateSku(item)" :disabled="true">
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left">
              <div class="table-cell-content">
                <input class="table-data-barcode-input barcode-multiple" placeholder="1234567890123"
                  v-model="item[1].barcode" @input="onValidateBarcode(item)" :disabled="!item[1].available">
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left">
              <div class="table-cell-content">
                <div class="price-input-wrapper"
                  :class="{ 'price-input-wrapper-on-error': item[1].priceError || item[1].priceExceedError }">
                  <span class="price-currency">฿</span>
                  <div class="price-divider"></div>
                  <input class="table-data-price-input" placeholder="0" v-model="item[1].price"
                    @input="onValidatePrice(item)" @blur="onValidatePrice(item)"
                    :disabled="!item[1].available">
                </div>

                <div class="helper-text"
                  v-if="item[1].priceError || item[1].priceExceedError || item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthLessThan2 || item[1].skuErroridenticalProductCode || item[1].skuErroridenticalProductCodeInTable">
                  <div class="validation-text">
                    <p v-if="item[1].priceError">{{ translations.pleaseEnterPrice }}</p>
                    <p v-if="item[1].priceExceedError">{{ translations.priceExceedLimit }}</p>
                  </div>
                </div>
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left" v-if="productPhysical && !onEdit">
              <div class="table-cell-content">
                <input class="table-data-stock-input" placeholder="0" v-model="item[1].stock"
                  @input="onValidateStock(item)" @blur="onValidateStock(item)"
                  :disabled="!item[1].available">
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="center">
              <div class="table-cell-content">
                <ssk-toggle size="md" :checked="item[1].available"
                  @click="onToggleStatus(item[1])"></ssk-toggle>
              </div>
            </ssk-table-cell>
          </template>
        </template>
      </ssk-dynamic-table>
    </div>

    <!-- Show more button -->
    <div class="show-more-button-container"
      v-if="Object.keys(variants).length > limitVariant.tableVariantItem"
      @click="onToggleShowAll">
      <button>
        <ssk-text size="md" color="black.900">{{ textButtonShowmore }}</ssk-text>
        <ssk-icon :size="'xs'" :name="isShowAll ? 'outline-chevron-up' : 'outline-chevron-down'"
          color="#6B7280"></ssk-icon>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue'
import type { ProductVariantItem } from "@/entity/Type/Product/ProductVariant"
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'
import { calculateColumnWidths } from '@/utils/customStyleSSK/sskDynamicTable'

type TableHeader = { label: string; align: 'left' | 'center' | 'right', required: boolean }

const props = defineProps({
  variants: {
    type: Object as PropType<Record<string, ProductVariantItem>>,
    required: true
  },
  productPhysical: {
    type: Boolean,
    default: false
  },
  onEdit: {
    type: Boolean,
    default: false
  },
  isShowAll: {
    type: Boolean,
    default: false
  },
  limitVariant: {
    type: Object,
    default: () => ({ tableVariantItem: 10 })
  },
  translations: {
    type: Object,
    required: true
  }
})

const emit = defineEmits([
  'select-image',
  'validate-sku',
  'validate-barcode',
  'validate-price',
  'validate-stock',
  'toggle-status',
  'toggle-show-all'
])

// Calculate column widths based on product type and edit mode
const columnWidths = computed(() => {
  // Column definitions:
  // 1. Image (empty) - 82px
  // 2. Product Options - 156px (212px without stock - gets 50% of stock width)
  // 3. SKU - 231.5px (287.5px without stock - gets 50% of stock width)
  // 4. Barcode - 231.5px
  // 5. Price - 216px
  // 6. Initial Stock - 112px (only for create physical product)
  // 7. Status - 107px

  // When stock column is hidden, distribute its width (112px):
  // - 50% (56px) to Product Options: 156 + 56 = 212px
  // - 50% (56px) to SKU: 231.5 + 56 = 287.5px

  const baseWidths = props.productPhysical && !props.onEdit
    ? [82, 156, 231.5, 231.5, 216, 112, 107]
    : [82, 212, 287.5, 231.5, 216, 107]

  return calculateColumnWidths(baseWidths)
})

// Define table headers dynamically
const tableHeaders = computed<TableHeader[]>(() => {
  const headers: TableHeader[] = [
    { label: '', align: 'center', required: false },
    { label: props.translations.productOptions, align: 'left', required: false },
    { label: props.translations.sku, align: 'left', required: true },
    { label: props.translations.barcode, align: 'left', required: false },
    { label: props.translations.price, align: 'left', required: true },
  ]

  if (props.productPhysical && !props.onEdit) {
    headers.push({ label: props.translations.initialStock, align: 'left', required: false })
  }

  headers.push({ label: props.translations.status, align: 'center', required: false })

  return headers
})

const textButtonShowmore = computed(() => props.isShowAll ? "แสดงน้อยลง" : "แสดงทั้งหมด")

function isShowVariant(index: number) {
  if (props.isShowAll) {
    return true
  }

  if (index < props.limitVariant.tableVariantItem) {
    return true
  } else {
    return false
  }
}

function handleSelectImage(item: any, imageUrl: string) {
  emit('select-image', item, imageUrl)
}

function onValidateSku(item: any) {
  emit('validate-sku', item)
}

function onValidateBarcode(item: any) {
  emit('validate-barcode', item)
}

function onValidatePrice(item: any) {
  emit('validate-price', item)
}

function onValidateStock(item: any) {
  emit('validate-stock', item)
}

function onToggleStatus(data: ProductVariantItem) {
  emit('toggle-status', data)
}

function onToggleShowAll() {
  emit('toggle-show-all')
}
</script>

<style scoped>
.variant-table-container {
  overflow: hidden;
  margin-top: 24px;
  border-radius: 8px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  width: 100%;
}

#table-variant-multiple {
  border: 1px solid #e5e7eb;
  border-bottom: none;
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
}

#table-variant-multiple * {
  box-sizing: border-box;
}

.table-cell-content {
  width: 100%;
  display: flex;
  align-items: flex-start;
}

ssk-header-cell {
  height: 48px;
  color: var(--color-text-default, #1F2937);
  background: var(--color-bg-default-darker, #F9FAFB);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
  --table-gap: 4px;
  --table-padding: 14px 12px;
}

ssk-table-cell {
  --table-padding: 10px 0px;
  min-height: 72px;
}

.img-table-data {
  display: flex;
  justify-content: center;
  align-items: center;
  background-repeat: no-repeat;
  background-size: cover;
  width: 100.5px;
  height: 100.5px;
  position: relative;
  padding: 16px;
  border-radius: 8.375px;
  border: var(--Measurement-0, 2.094px) solid var(--color-stroke-default, #E5E7EB);
  box-sizing: border-box;
  overflow: hidden;
}

.img-table-data:hover {
  cursor: pointer;
}

.img-container-table-data {
  position: relative;
}

#variant-item-name {
  width: 100%;
  word-wrap: break-word;
  word-break: break-all;
  min-width: 24px;
  padding: 0px 8px;
  gap: 4px;
  flex-shrink: 0;
  border-radius: var(--radius-rounded-8px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default-darker, #F9FAFB);
}

.table-data-price-input,
.table-data-sku-input,
.table-data-stock-input,
.table-data-barcode-input {
  display: flex;
  min-height: 40px;
  max-height: 40px;
  align-items: flex-start;
  flex: 1 0 0;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px #E5E7EB solid;
  padding: 8px;
  padding-left: 16px;
  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.table-data-stock-input {
  text-align: end;
}

.table-data-price-input {
  text-align: end;
}

.table-data-price-input:focus,
.table-data-sku-input:focus,
.table-data-stock-input:focus,
.table-data-barcode-input:focus {
  border-color: #1B8BF5;
  outline: none;
}

.table-data-price-input:hover,
.table-data-stock-input:hover {
  cursor: pointer;
}

.table-data-price-input {
  width: 100%;
}

.table-data-barcode-input {
  width: 100%;
}

.barcode-multiple {
  overflow: hidden;
  text-overflow: ellipsis;
}

.table-data-sku-input {
  width: 100%;
}

.table-data-stock-input {
  width: 100%;
  text-align: end;
}

.price-input-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 40px;
  max-height: 40px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px #E5E7EB solid;
  overflow: hidden;
}

.price-input-wrapper:focus-within {
  border-color: #1B8BF5;
}

.price-input-wrapper-on-error {
  border: 1px #E11D48 solid;
  box-shadow: 0 0 0 4px rgba(225, 29, 72, 0.24);
}

.price-currency {
  padding: 0 8px 0 12px;
  font-size: 24px;
  font-family: DB HeaventRounded;
  font-weight: 400;
  color: #9CA3AF;
  white-space: nowrap;
  user-select: none;
}

.price-divider {
  width: 1px;
  height: 24px;
  background-color: #E5E7EB;
  flex-shrink: 0;
}

.price-input-wrapper .table-data-price-input {
  border: none;
  border-radius: 0;
  min-height: unset;
  max-height: unset;
  flex: 1;
}

.price-input-wrapper .table-data-price-input:focus {
  border-color: transparent;
  outline: none;
}

.price-input-wrapper:has(input:disabled) {
  background: #E5E7EB;
}

.price-input-wrapper:has(input:disabled) .table-data-price-input {
  background: transparent;
  color: #9CA3AF;
}

.price-input-wrapper:has(input:disabled) .price-divider {
  background-color: #D1D5DB;
}

.table-data-price-input-on-error,
.table-data-sku-input-on-error {
  display: flex;
  height: 40px;
  align-items: flex-start;
  flex: 1 0 0;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px #E11D48 solid;
  box-shadow: 0 0 0 4px rgba(225, 29, 72, 0.24);
  padding: 8px;
  padding-left: 16px;
  font-size: 24px;
  font-family: DB HeaventRounded;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.table-data-price-input-on-error:hover,
.table-data-sku-input-on-error:hover {
  cursor: pointer;
}

.table-data-price-input-on-error:focus,
.table-data-sku-input-on-error:focus {
  border-color: #1B8BF5;
  outline: none;
}

.helper-text {
  width: 100%;
  height: 100%;
}

.validation-text {
  height: fit-content;
}

.show-more-button-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 16px;
  padding: 8px 0;
  cursor: pointer;
}

.show-more-button-container button {
  display: flex;
  gap: 16px;
  background: none;
  border: none;
  color: var(--color-text-default, #1F2937);
  font-family: "DB HeaventRounded";
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type=number] {
  -moz-appearance: textfield;
}
</style>
