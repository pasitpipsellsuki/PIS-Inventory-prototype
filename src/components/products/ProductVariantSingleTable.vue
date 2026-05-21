<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <ssk-dynamic-table id="table-variant-single" :columnsWidth="columnWidths" stripedBackgroundColor="#F9FAFB">

    <!-- Headers -->
    <template v-for="(header, index) in tableHeaders" :key="`header-${index}`">
      <ssk-header-cell slot="headers" :align="header.align" color="gray">
        <ssk-text size="sm" color="gray" fontWeight="medium">{{ header.label }}</ssk-text>
        <ssk-text v-show="header.required" color="error" fontWeight="medium">*</ssk-text>
      </ssk-header-cell>
    </template>

    <!-- Data Row -->
    <template v-for="(item, index) in Object.entries(variant)" :key="index">
      <ssk-table-cell align="left">
        <div class="table-cell-content">
          <ssk-input size="md" placeholder="SKU1234567890" v-model="item[1].sku" @input="onValidateSku(item)"
            @blur="onValidateSku(item)" :disabled="true" />
        </div>
      </ssk-table-cell>

      <ssk-table-cell align="left">
        <div class="table-cell-content">
          <ssk-input size="md" placeholder="1234567890123" v-model="item[1].barcode" @input="onValidateBarcode(item)"
            @blur="onValidateBarcode(item)" />
        </div>
      </ssk-table-cell>

      <ssk-table-cell align="left">
        <div class="table-cell-content">
          <ssk-input size="md" placeholder="0" v-model="item[1].price" @input="onValidatePrice(item)"
            @blur="onValidatePrice(item)" :error="item[1].priceError || item[1].priceExceedError"
            :helperText="getPriceHelperText(item[1])" :id="inputPriceId">
            <ssk-input-addon slot="prefix">
              <div class="add-on-prefix-thai-bath">฿</div>
              <div class="right-border" />
            </ssk-input-addon>
          </ssk-input>
        </div>
      </ssk-table-cell>

      <ssk-table-cell align="left" v-if="productPhysical && !onEdit">
        <div class="table-cell-content">
          <ssk-input size="md" placeholder="0" v-model="item[1].stock" @input="onValidateStock(item)"
            @blur="onValidateStock(item)" />
        </div>
      </ssk-table-cell>
    </template>
  </ssk-dynamic-table>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue'
import type { ProductVariantItem } from "@/entity/Type/Product/ProductVariant"
import { formatPriceInput } from '@/utils/convertValue';
import { setCursorToPreviousPosition } from '@/utils/basicHelper';
import { getInputElementInInputTag } from '@/utils/manipulationDom';

type TableHeader = { label: string; align: 'left' | 'center' | 'right', required: boolean }

const props = defineProps({
  variant: {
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
  translations: {
    type: Object,
    required: true
  }
})

const emit = defineEmits([
  'validate-sku',
  'validate-barcode',
  'validate-price',
  'validate-stock'
])

const inputPriceId = 'variant-price-single'

// Calculate column widths - use equal distribution (1fr) for single variant table
const columnWidths = computed(() => {
  // Single variant table uses equal width distribution (1fr per column)
  // With stock: 4 columns -> ['1fr', '1fr', '1fr', '1fr']
  // Without stock: 3 columns -> ['1fr', '1fr', '1fr']
  return props.productPhysical && !props.onEdit
    ? ['1fr', '1fr', '1fr', '1fr']
    : ['1fr', '1fr', '1fr']
})

// Define table headers dynamically
const tableHeaders = computed<TableHeader[]>(() => {
  const headers: TableHeader[] = [
    { label: props.translations.sku + ' ', align: 'left', required: true },
    { label: props.translations.barcode, align: 'left', required: false },
    { label: props.translations.price + ' ', align: 'left', required: true },
  ]

  if (props.productPhysical && !props.onEdit) {
    headers.push({ label: props.translations.initialStock, align: 'left', required: false })
  }

  return headers
})

function onValidateSku(item: [string, ProductVariantItem]) {
  emit('validate-sku', item)
}

function onValidateBarcode(item: [string, ProductVariantItem]) {
  emit('validate-barcode', item)
}

function onValidatePrice(item: [string, ProductVariantItem]) {
  item[1].price = formatPriceInput(String(item[1].price))
  const inputElement = getInputElementInInputTag(inputPriceId)
  setCursorToPreviousPosition(item[1].price, inputElement)
  emit('validate-price', item)
}

function onValidateStock(item: [string, ProductVariantItem]) {
  emit('validate-stock', item)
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
</script>

<style scoped>
#table-variant-single * {
  box-sizing: border-box;
}

#table-variant-single {
  margin-top: 24px;
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
}

ssk-header-cell {
  --table-gap: 4px;
  height: 48px;
  color: var(--color-text-default, #1F2937);
  background: var(--color-bg-default-darker, #F9FAFB);
}

ssk-table-cell {
  --table-padding: 16px;
  --table-border-color: none;
  min-height: 72px;
}

.table-cell-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-start;
}

.add-on-prefix-thai-bath {
  display: flex;
  align-items: center;
  padding: 8px;
  padding-left: 4px;
}

.right-border {
  height: 16px;
  border-right: 1px solid #e5e7eb;
}

ssk-table-cell ssk-input {
  width: 100%;
}

ssk-input {
  --border-color: #e5e7eb;
  --border-color-disabled: #D1D5DB;
  --background-color-disabled: #E5E7EB;
  --color-disabled: #9CA3AF;
}
</style>
