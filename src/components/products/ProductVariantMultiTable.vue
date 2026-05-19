<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <div class="product-variant-multi-table">
    <!-- Table Section -->
    <div class="variant-table-container">
      <ssk-dynamic-table :id=tableMultipleId :columnsWidth="columnWidths" stripedBackgroundColor="#F9FAFB">
        <!-- Headers -->
        <template v-for="(header, index) in tableHeaders" :key="`header-${index}`">
          <ssk-header-cell slot="headers" :align="header.align" color="gray"
            :class="{ 'last-header': index === 0 || index === tableHeaders.length - 1 }">
            <ssk-text size="sm" color="gray" fontWeight="medium">{{ header.label }}</ssk-text>
            <ssk-icon v-if="index === tableHeaders.length - 1" name="outline-information-circle" size="sm" color="gray"/>
            <ssk-text v-show="header.required" color="error" fontWeight="medium">*</ssk-text>
          </ssk-header-cell>
        </template>

        <!-- Data Cells -->
        <template v-for="(item, index) in Object.entries(variants)" :key="index">
          <template v-if="isShowVariant(index)">
            <ssk-table-cell align="center" :class="{ 'last-cell': isLastRow(index) }">
              <div class="table-cell-content">
                <div class="col-image" @click="handleSelectImage(item, item[1].images[0]?.image_url)">
                  <ssk-image
                    :src="item[1].images[0]?.image_url ? mapFilePathToFullURL(item[1].images[0].image_url) : '/UploadImage.png'"
                    alt="image-variant" />
                </div>
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left" :class="{ 'last-cell': isLastRow(index) }">
              <div class="table-cell-content" style="padding-top: 12px;">
                <ssk-badge variant="subtle" themeColor="gray" size="md">
                  <ssk-text size="sm" color="gray" fontWeight="medium">
                    {{ item[1].name }}
                  </ssk-text>
                </ssk-badge>
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left" :class="{ 'last-cell': isLastRow(index) }">
              <div class="table-cell-content">
                <ssk-input size="md" placeholder="SKU1234567890" v-model="item[1].sku" @input="onValidateSku(item)"
                  @blur="onValidateSku(item)" :disabled="true"
                  :error="item[1].skuError || item[1].skuErrorlengthLessThan2 || item[1].skuErrorlengthMoreThan30 || item[1].skuErroridenticalProductCode || item[1].skuErroridenticalProductCodeInTable"
                  :helperText="getSkuHelperText(item[1])" />
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left" :class="{ 'last-cell': isLastRow(index) }">
              <div class="table-cell-content">
                <ssk-input size="md" placeholder="1234567890123" v-model="item[1].barcode"
                  @input="onValidateBarcode(item)" :disabled="!item[1].available" />
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left" :class="{ 'last-cell': isLastRow(index) }">
              <div class="table-cell-content">
                <ssk-input size="md" placeholder="0" v-model="item[1].price" :id="'variant-price-multi-' + item[0]" @input="onValidatePrice(item, 'variant-price-multi-' + item[0])"
                  @blur="onValidatePrice(item, 'variant-price-multi-' + item[0])" :disabled="!item[1].available"
                  :error="item[1].priceError || item[1].priceExceedError" :helperText="getPriceHelperText(item[1])">
                  <ssk-input-addon slot="prefix">
                    <div class="add-on-prefix-thai-bath" :class="{ disabled: !item[1].available }">
                      <ssk-text size="sm" :color="!item[1].available ? 'gray.400' : 'gray.500'">
                        ฿
                      </ssk-text>
                    </div>
                    <div class="right-border" :class="{ disabled: !item[1].available }" />
                  </ssk-input-addon>
                </ssk-input>
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="left" v-if="productPhysical && !onEdit" :class="{ 'last-cell': isLastRow(index) }">
              <div class="table-cell-content">
                <ssk-input size="md" placeholder="0" v-model="item[1].stock" @input="onValidateStock(item)"
                  @blur="onValidateStock(item)" :disabled="!item[1].available" />
              </div>
            </ssk-table-cell>

            <ssk-table-cell align="center" :class="{ 'last-cell': isLastRow(index) }"
              style="--table-padding: 16px 8px;">
              <div class="table-cell-content col-toggle" style="padding-top: 13px;">
                <ssk-toggle size="lg" :checked="item[1].available" @click="onToggleStatus(item[1])" :disabled="hasVariantError(item[1])"></ssk-toggle>
              </div>
            </ssk-table-cell>
          </template>
        </template>
      </ssk-dynamic-table>
    </div>

    <!-- Show more button -->
    <div class="button-show-all-row-container" v-if="Object.keys(variants).length > limitVariant.tableVariantItem"
      @click="onToggleShowAll">
      <ssk-text size="sm" color="gray.800" fontWeight="medium">
        {{ textButtonShowmore }}
      </ssk-text>
      <ssk-icon :name="isShowAll ? 'outline-chevron-up' : 'outline-chevron-down'" size="sm" themeColor="gray" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch, type PropType } from 'vue'
import type { ProductVariantItem } from "@/entity/Type/Product/ProductVariant"
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'
import { changeBadgeStyle } from '@/utils/customStyleSSK/sskBadge';
import { formatPriceInput } from '../../utils/convertValue';
import { getInputElementInInputTag } from '../../utils/manipulationDom';
import { setCursorToPerviousPosition } from '../../utils/basicHelper';

type TableHeader = { label: string; align: 'left' | 'center' | 'right', required: boolean }
const tableMultipleId = "table-variant-multiple"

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

const columnWidths = computed(() => {
  // Column definitions matching Svelte example:
  // 1. Image - 82px
  // 2. Product Options - 156px
  // 3. SKU - 287.5px (edit mode) / 231.5px (create mode)
  // 4. Barcode - 280.5px (edit mode) / 223.5px (create mode)
  // 5. Price - 216px
  // 6. Initial Stock - 112px (only for create physical product)
  // 7. Status - 109px

  const baseWidths = props.productPhysical && !props.onEdit
    ? ['82px', '156px', '229px', '229px', '216px', '112px', '107px']
    : ['82px', '152px', '287.5px', '286.5px', '216px', '107px']

  return baseWidths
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

function isLastRow(index: number) {
  const totalVariants = Object.keys(props.variants).length
  const maxIndex = props.isShowAll ? totalVariants - 1 : Math.min(props.limitVariant.tableVariantItem, totalVariants) - 1
  return index === maxIndex
}

function handleSelectImage(item: [string, ProductVariantItem], imageUrl: string) {
  emit('select-image', item, imageUrl)
}

function onValidateSku(item: [string, ProductVariantItem]) {
  emit('validate-sku', item)
}

function onValidateBarcode(item: [string, ProductVariantItem]) {
  emit('validate-barcode', item)
}

function onValidatePrice(item: [string, ProductVariantItem], inputPriceId: string) {
  item[1].price = formatPriceInput(String(item[1].price))
  const inputElement = getInputElementInInputTag(inputPriceId)
  setCursorToPerviousPosition(item[1].price, inputElement)
  emit('validate-price', item)
}

function onValidateStock(item: [string, ProductVariantItem]) {
  emit('validate-stock', item)
}

function hasVariantError(data: ProductVariantItem): boolean {
  return data.priceError || data.priceExceedError ||
    data.skuError || data.skuErrorlengthLessThan2 ||
    data.skuErrorlengthMoreThan30 || data.skuErroridenticalProductCode ||
    data.skuErroridenticalProductCodeInTable
}

function getPriceHelperText(variantItem: ProductVariantItem) {
  if (variantItem.priceError) {
    return props.translations.pleaseEnterPrice
  }
  if (variantItem.priceExceedError) {
    return props.translations.priceExceedLimit
  }
  return ''
}

function getSkuHelperText(variantItem: ProductVariantItem) {
  if (variantItem.skuError) {
    return props.translations.skuError || 'SKU error'
  }
  if (variantItem.skuErrorlengthLessThan2) {
    return props.translations.skuErrorlengthLessThan2 || 'SKU must be at least 2 characters'
  }
  if (variantItem.skuErrorlengthMoreThan30) {
    return props.translations.skuErrorlengthMoreThan30 || 'SKU must be less than 30 characters'
  }
  if (variantItem.skuErroridenticalProductCode) {
    return props.translations.skuErroridenticalProductCode || 'SKU already exists'
  }
  if (variantItem.skuErroridenticalProductCodeInTable) {
    return props.translations.skuErroridenticalProductCodeInTable || 'SKU already exists in table'
  }
  return ''
}

function onToggleStatus(data: ProductVariantItem) {
  if (hasVariantError(data)) return
  emit('toggle-status', data)
}

function onToggleShowAll() {
  emit('toggle-show-all')
}

onMounted(() => {
  changeBadgeStyle({
    containerId: tableMultipleId,
    styles: { width: '100%', 'justify-content': 'flex-start' }
  })
})

watch(() => props.variants, () => {
  changeBadgeStyle({
    containerId: tableMultipleId,
    styles: { width: '100%', 'justify-content': 'flex-start' }
  })
}, { deep: true })
</script>

<style scoped>
#table-variant-multiple * {
  box-sizing: border-box;
}

.variant-table-container {
  overflow: hidden;
  margin-top: 24px;
  border-radius: 8px;

  width: 100%;
}

#table-variant-multiple {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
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
  --table-gap: 4px;
  --table-padding: 14px 12px;
}

ssk-table-cell {
  --table-padding: 16px;
  min-height: 72px;
}

.last-header {
  --table-padding: 0 8px;
}

.last-cell {
  --table-border-color: none;
}

.table-cell-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-start;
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

.add-on-prefix-thai-bath {
  display: flex;
  align-items: center;
  padding: 8px;
  padding-left: 4px;
}

.add-on-prefix-thai-bath.disabled {
  color: #737373;
}

.right-border {
  height: 16px;
  border-right: 1px solid #e5e7eb;
}

.right-border.disabled {
  border-right: 1px solid #d1d5db;
}

#table-variant-multiple ssk-table-cell ssk-input {
  width: 100%;
}

ssk-input {
  --border-color: #e5e7eb;
  --background-color: white;
  --border-color-disabled: #d1d5db;
  --background-color-disabled: #E5E7EB;
  --color-disabled: #9CA3AF;
}

ssk-badge {
  width: 100%;
  --ssk-colors-gray-100: #e5e7eb;
  --ssk-colors-gray-50: white;
  --ssk-colors-gray-500: #1f2937;
  word-break: break-word;
}

.col-image {
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  cursor: pointer;
}

.col-image ssk-image {
  --ssk-width-md: 50px;
  --ssk-height-md: 50px;
}

.col-toggle {
  display: flex;
  justify-content: center;
}

.button-show-all-row-container{
  display: flex;
  justify-content: center;
  padding: 8px 0;
  cursor: pointer;
  gap: 8px;
}
</style>
