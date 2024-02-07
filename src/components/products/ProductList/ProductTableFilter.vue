<template>
  <div class="table-filter-container">
    <div class="left-container">
      <div id="productType" class="product-type-selection" @click="onSelectProductType">
        <span class="product-type-selection-text">{{ productType }}</span>
      </div>
      <div class="items">
        <li class="item" @click="updateProductType(PHYSICAL)">
          <input v-model="physical" class="checkbox" type="checkbox" :disabled="disablePhysical" />
          <ssk-text size="md" color="black.900">ผลิตภัณฑ์</ssk-text>
        </li>
        <li class="item" @click="updateProductType(DIGITAL)">
          <input v-model="digital" class="checkbox" type="checkbox" :disabled="disableDigital" />
          <ssk-text size="md" color="black.900">ดิจิตอล</ssk-text>
        </li>
        <li class="item" @click="updateProductType(SERVICE)">
          <input v-model="service" class="checkbox" type="checkbox" :disabled="disableService" />
          <ssk-text size="md" color="black.900">บริการ</ssk-text>
        </li>
      </div>

      <div id="input-container">
        <input id="search-field" v-model="searchfield" placeholder="ชื่อสินค้า,ตัวเลือกสินค้า,รหัสสินค้า"
          @input="Search" />
        <img src="/MagnifyingGlass.svg" id="input-img" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useCounterStore } from '@/stores/ProductList/counter';

const ALL_PRODUCT_TYPE = 'ทุกประเภทสินค้า'
const productItemStore = useProductList()
const searchfield = ref('')
const productType = ref(ALL_PRODUCT_TYPE)
const productTypeForSearch = ref('')
const physical = ref(true)
const digital = ref(true)
const service = ref(true)
const disablePhysical = ref(false)
const disableDigital = ref(false)
const disableService = ref(false)
const counter = useCounterStore();

let timer: ReturnType<typeof setTimeout>;
const Search = () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const query: any = {
      ...productItemStore.productFilter,
      keyword: searchfield.value,
      type: productTypeForSearch.value,
      offset: 0
    }
    productItemStore.SET_CURRENT_PAGE(1)
    productItemStore.SET_PRODUCT_FILTER(query)
    productItemStore.getProductItem(productItemStore.productFilter)
  }, 500);
};

function onSelectProductType() {
  counter.resetCounter()
  const items = document.querySelector('.items') as HTMLElement
  if (items.style.display === 'block') {
    items.style.display = 'none'
  } else {
    items.style.display = 'block'
  }
}

const PHYSICAL = 'ผลิตภัณฑ์'
const DIGITAL = 'ดิจิตอล'
const SERVICE = 'บริการ'

function updateProductType(type: string) {
  counter.resetCounter()
  if (type === PHYSICAL) {
    if (productType.value === PHYSICAL) {
      return
    }
    physical.value = !physical.value
  }

  if (type === DIGITAL) {
    if (productType.value === DIGITAL) {
      return
    }
    digital.value = !digital.value
  }

  if (type === SERVICE) {
    if (productType.value === SERVICE) {
      return
    }
    service.value = !service.value
  }

  if (physical.value && digital.value && service.value) {
    productType.value = ALL_PRODUCT_TYPE
  }

  if (physical.value && digital.value && !service.value) {
    productType.value = `${PHYSICAL}, ${DIGITAL}`
    productTypeForSearch.value = 'physical,digital'
    disablePhysical.value = false
    disableDigital.value = false
    disableService.value = false
  }

  if (physical.value && !digital.value && service.value) {
    productType.value = `${PHYSICAL}, ${SERVICE}`
    productTypeForSearch.value = 'physical,service'
    disablePhysical.value = false
    disableDigital.value = false
    disableService.value = false
  }

  if (!physical.value && digital.value && service.value) {
    productType.value = `${DIGITAL}, ${SERVICE}`
    productTypeForSearch.value = 'digital,service'
    disablePhysical.value = false
    disableDigital.value = false
    disableService.value = false
  }

  if (physical.value && !digital.value && !service.value) {
    productType.value = PHYSICAL
    productTypeForSearch.value = 'physical'
  }

  if (!physical.value && digital.value && !service.value) {
    productType.value = DIGITAL
    productTypeForSearch.value = 'digital'
  }

  if (!physical.value && !digital.value && service.value) {
    productType.value = SERVICE
    productTypeForSearch.value = 'service'
  }

  if (physical.value && digital.value && service.value) {
    productType.value = ALL_PRODUCT_TYPE
    productTypeForSearch.value = ''
  }

  if (productType.value === PHYSICAL) {
    disablePhysical.value = true
  }

  if (productType.value === DIGITAL) {
    disableDigital.value = true
  }

  if (productType.value === SERVICE) {
    disableService.value = true
  }

  Search()
}

</script>

<style scoped>
.table-filter-container {
  display: flex;
  padding: 20px 24px;
  justify-content: space-between;
  align-items: center;
  align-self: stretch;

  height: 80px;

  border-bottom: 1px solid var(--color-stroke-divider, #e5e7eb);
}

.product-category-selection {
  /* Reset. */
  border: unset;

  /* Style */
  width: 100%;
  width: 180px;
  height: 40px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #d1d5db);
  background: var(--color-bg-default, #fff);

  /* custom arrow icon*/
  appearance: none;
  background-image: url('/ChevronDownSmall.svg');
  background-repeat: no-repeat;
  background-position: right 1rem top 50%;
  background-size: 24px 24px;

  /* layout */

  padding: 8px 16px;

  /* text */
  overflow: hidden;
  color: var(--color-text-default, #1f2937);
  text-overflow: ellipsis;
  white-space: nowrap;

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: DB HeaventRounded;
  font-size: 23px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  /* 24px */
}

.product-category-selection:focus,
.product-category-selection:active {
  /* Add styles for focused/active state */
  outline: none;
  /* Remove the default focus outline */
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32a9ff);
}

.product-filter-selection {
  /* Reset. */
  border: unset;

  /* Style */
  width: 100%;
  width: 166px;
  height: 40px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #d1d5db);
  background: var(--color-bg-default, #fff);

  /* custom arrow icon*/
  appearance: none;
  background-image: url('/ChevronDownSmall.svg');
  background-repeat: no-repeat;
  background-position: right 1rem top 50%;
  background-size: 24px 24px;

  /* layout */
  padding: 8px 16px;

  /* text */
  overflow: hidden;
  color: var(--color-text-default, #1f2937);
  text-overflow: ellipsis;
  white-space: nowrap;

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: DB HeaventRounded;
  font-size: 23px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  /* 24px */
}

.product-filter-selection:focus,
.product-filter-selection:active {
  outline: none;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32a9ff);
}

#input-container {
  position: relative;
  padding: 0;
  margin: 0;
}

#input-img {
  position: absolute;
  bottom: 8px;
  left: 10px;
  width: 24px;
  height: 24px;
}

#search-field {
  display: flex;
  height: 40px;
  padding: 8px 40px;
  align-items: center;
  gap: 8px;
  align-self: stretch;

  width: 480px;
  height: 40px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);
  caret-color: #32a9ff;

  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

#search-field:focus,
#search-field:active {
  outline: none;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32a9ff);
}

.left-container {
  display: flex;
  gap: 16px;
}

.product-type-selection {
  cursor: pointer;
  /* display: inline-block; */

  width: 300px;
  height: 40px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #d1d5db);
  background: var(--color-bg-default, #fff);

  /* custom arrow icon*/
  appearance: none;
  background-image: url('/ChevronDownSmall.svg');
  background-repeat: no-repeat;
  background-position: right 1rem top 50%;
  background-size: 24px 24px;

  /* layout */

  padding: 8px 16px;

  /* text */
  overflow: hidden;
  color: var(--color-text-default, #1f2937);
  text-overflow: ellipsis;
  white-space: nowrap;

  /* font */
  font-family: DB HeaventRounded;
  font-size: 23px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.items {
  display: none;
  position: absolute;
  margin-top: 48px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #d1d5db);
  background: var(--color-bg-default, #fff);
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  list-style: none;
  width: 300px;
  padding: 2px;
}

.item {
  display: flex;
  cursor: pointer;
  padding: 10px 16px 10px 16px;
  height: 48px;
  gap: 8px;
}

li:hover {
  background-color: #F0F9FF;
}

.checkbox {
  width: 20px;
  height: 20px;
}
</style>
