<template>
  <div class="table-filter-container">
    <div class="left-container">
      <div id="productType" ref="productTypeRef" class="product-type-selection" @click="onSelectProductType">
        <span class="product-type-selection-text" :class="isPlaceholder ? 'placeholder-text' : 'selected-text'">{{ productType }}</span>
        <ssk-icon :name="isShowDropDown ? 'solid-chevron-up' : 'solid-chevron-down'" themeColor="gray"
          class="expand-icon" />
      </div>
      <div class="items" ref="itemsRef">
        <div class="item" @click="onSelectFilter(PHYSICAL)">
          <input v-model="physical" class="checkbox checkmark" type="checkbox" />
          <ssk-text size="md" color="black.900">ผลิตภัณฑ์</ssk-text>
        </div>
        <div class="item" @click="onSelectFilter(DIGITAL)">
          <input v-model="digital" class="checkbox" type="checkbox" />
          <ssk-text size="md" color="black.900">ดิจิทัล</ssk-text>
        </div>
        <div class="item" @click="onSelectFilter(SERVICE)">
          <input v-model="service" class="checkbox" type="checkbox" />
          <ssk-text size="md" color="black.900">บริการ</ssk-text>
        </div>
      </div>

      <div id="input-container">
        <input id="search-field" v-model="keyword" placeholder="ชื่อสินค้า, รหัสสินค้า" @input="onInputKeyword" />
        <img src="/MagnifyingGlass.svg" id="input-img" alt="glass" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted } from 'vue'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useCounterStore } from '@/stores/ProductList/counter'
import { useRoute } from 'vue-router'
import {
  extractQueryStringProductList,
  updatedQueryStringProductList,
  updatedQueryStringFilter,
  updatedQueryStringKeyword
} from '@/utils/queryStringProductList'
import { sentEventSetQueryString } from '@/entity/event/publisher'
import router from '@/router'
import { useIframe } from '@/stores/Iframe/Iframe'
import type { queryStringProductList } from '@/entity/Type/queryString/ProductListPage'
import type { ProductItemParams } from '@/entity/Interface/Product/ProductItemParams'
import { EVENT_TOPICS } from '@/entity/event/topics'
import { addEventIframeListener, removeEventIframeListener } from '@/entity/event/eventReceiver'
import { isQueryStringPayload, type QueryStringPayload } from '@/entity/event/type'

const route = useRoute()
const productItemStore = useProductList()
const counter = useCounterStore()
const storeIframe = useIframe()

const itemsRef = ref<HTMLElement | null>(null)
const productTypeRef = ref<HTMLElement | null>(null)
const keyword = ref('')
const PLACEHOLDER_PRODUCT_TYPE = 'เลือกประเภทสินค้า'
const productType = ref(PLACEHOLDER_PRODUCT_TYPE)
const productTypeForSearch = ref('')
const physical = ref(false)
const digital = ref(false)
const service = ref(false)
const isShowDropDown = ref(false)

const ALL_PRODUCT_TYPE = 'ทุกประเภทสินค้า'
const PHYSICAL = 'ผลิตภัณฑ์'
const DIGITAL = 'ดิจิทัล'
const SERVICE = 'บริการ'
const isPis = computed(() => storeIframe.appName === '')
const isPlaceholder = computed(() => productType.value === PLACEHOLDER_PRODUCT_TYPE)

function handleEventSetQueryStringProductList(payload: QueryStringPayload) {
  setQueryStringOtherPlatForm(payload.queryString)
}

function handleClickOutside(event: MouseEvent) {
  const clickedInsideTrigger = productTypeRef.value?.contains(event.target as Node)
  const clickedInsideItems = itemsRef.value?.contains(event.target as Node)
  if (!clickedInsideTrigger && !clickedInsideItems) {
    isShowDropDown.value = false
    if (itemsRef.value) itemsRef.value.style.display = 'none'
  }
}

onMounted(() => {
  setPathToProductList()
  setProductType()
  setKeyword()
  addEventIframeListener(
    EVENT_TOPICS.RECEIVE_QUERY_STRING_PRODUCT_LIST,
    handleEventSetQueryStringProductList,
    isQueryStringPayload
  )
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  removeEventIframeListener(
    EVENT_TOPICS.RECEIVE_QUERY_STRING_PRODUCT_LIST,
    handleEventSetQueryStringProductList
  )
  document.removeEventListener('click', handleClickOutside)
})

function setPathToProductList() {
  const { path } = route
  if (path === '/') {
    router.push({ path: '/product-list', query: { ref_id: storeIframe.refId } })
  }
}

function setProductType() {
  const queryString = extractQueryStringProductList(route.query)
  if (queryString && queryString.filter) {
    productTypeForSearch.value = queryString.filter
    setEachTypeFilter(queryString.filter)
    productItemStore.SET_PRODUCT_FILTER_TYPE(productTypeForSearch.value)
  }
}

function setKeyword() {
  const queryString = extractQueryStringProductList(route.query)
  if (queryString && queryString.keyword) {
    keyword.value = queryString.keyword
    productItemStore.SET_PRODUCT_FILTER_KEYWORD(queryString.keyword)
  }
}

function setEachTypeFilter(filterTH: string) {
  const arrFilterTH = filterTH.split(',')
  for (const type of arrFilterTH) {
    updateProductType(type)
  }
  updateProductTypeForSearch()
}

let timer: ReturnType<typeof setTimeout>
const Search = () => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    const query: any = {
      ...productItemStore.productFilter,
      keyword: keyword.value,
      type: productTypeForSearch.value,
      offset: 0
    }
    productItemStore.SET_CURRENT_PAGE(1)
    productItemStore.SET_PRODUCT_FILTER(query)
    productItemStore.getProductItem(productItemStore.productFilter)
  }, 500)
}

function onSelectProductType() {
  counter.resetCounter()
  if (!itemsRef.value) return
  if (itemsRef.value.style.display === 'block') {
    isShowDropDown.value = false
    itemsRef.value.style.display = 'none'
  } else {
    isShowDropDown.value = true
    itemsRef.value.style.display = 'block'
  }
}

function onSelectFilter(filterTH: string) {
  updateProductType(filterTH)
  updateProductTypeForSearch()

  isPis.value
    ? setQueryStringFilterPIS(getFilterTH(productTypeForSearch.value))
    : setQueryStringFilterOtherPlatFrom(getFilterTH(productTypeForSearch.value))
  Search()
}

function setQueryStringFilterPIS(filterTH: string) {
  router.push({ query: updatedQueryStringFilter(route.query, filterTH) })
}

function getFilterTH(filterEN: string): string {
  let result = []

  for (const filter of filterEN.split(',')) {
    if (filter === 'physical') result.push(PHYSICAL)
    if (filter === 'digital') result.push(DIGITAL)
    if (filter === 'service') result.push(SERVICE)
  }

  return result.join(',')
}

function updateProductType(type: string) {
  counter.resetCounter()
  if (type === PHYSICAL) {
    physical.value = !physical.value
  }

  if (type === DIGITAL) {
    digital.value = !digital.value
  }

  if (type === SERVICE) {
    service.value = !service.value
  }
}

function resetProductType() {
  physical.value = false
  digital.value = false
  service.value = false
}

function updateProductTypeForSearch() {
  if (physical.value && digital.value && service.value) {
    productType.value = ALL_PRODUCT_TYPE
  }

  if (physical.value && digital.value && !service.value) {
    productType.value = `${PHYSICAL}, ${DIGITAL}`
    productTypeForSearch.value = 'physical,digital'
  }

  if (physical.value && !digital.value && service.value) {
    productType.value = `${PHYSICAL}, ${SERVICE}`
    productTypeForSearch.value = 'physical,service'
  }

  if (!physical.value && digital.value && service.value) {
    productType.value = `${DIGITAL}, ${SERVICE}`
    productTypeForSearch.value = 'digital,service'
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
    productTypeForSearch.value = 'physical,digital,service'
  }

  if (!physical.value && !digital.value && !service.value) {
    productType.value = PLACEHOLDER_PRODUCT_TYPE
    productTypeForSearch.value = ''
  }
}

function onInputKeyword() {
  isPis.value
    ? setQueryStringKeywordPIS(keyword.value)
    : setQueryStringKeywordOtherPlatFrom(keyword.value)
  Search()
}

function setQueryStringKeywordPIS(keyword: string) {
  router.push({ query: updatedQueryStringKeyword(route.query, keyword) })
}

function setQueryStringKeywordOtherPlatFrom(keyword: string) {
  const { filter } = extractQueryStringProductList(route.query)
  sentEventSetQueryString(keyword, filter, "")
}

function setQueryStringFilterOtherPlatFrom(filterTH: string) {
  const { keyword } = extractQueryStringProductList(route.query)
  sentEventSetQueryString(keyword, filterTH, "")
}

function setQueryStringOtherPlatForm(queryString: queryStringProductList) {
  router.push({ query: updatedQueryStringProductList(route.query, queryString) })
  updateComponentFilterAndKeyword(queryString)
  updateStoreAndGetProducts(queryString)
}

function updateComponentFilterAndKeyword(queryString: queryStringProductList) {
  resetProductType()
  setProductTypeFromOtherPlatform(queryString.filter)

  keyword.value = queryString.keyword
  const pageNum = parseInt(queryString.page)
  productItemStore.SET_CURRENT_PAGE(pageNum ? pageNum : 1)
}

function setProductTypeFromOtherPlatform(filterTH: string) {
  const arrFilterTH = filterTH.split(',')
  for (const type of arrFilterTH) {
    if (type === PHYSICAL) physical.value = true
    if (type === DIGITAL) digital.value = true
    if (type === SERVICE) service.value = true
  }

  updateProductTypeForSearch()
}

function updateStoreAndGetProducts(queryString: queryStringProductList) {
  const pageNum = parseInt(queryString.page)
  const filter: ProductItemParams = {
    ...productItemStore.productFilter,
    keyword: queryString.keyword,
    type: productTypeForSearch.value,
    offset: pageNum ? (pageNum - 1) * 10 : 0
  }
  productItemStore.SET_PRODUCT_FILTER(filter)
  productItemStore.getProductItem(productItemStore.productFilter)
}
</script>

<style scoped>
@import '../../../assets/input.css';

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
  position: relative;

  width: 300px;
  height: 40px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #E5E7EB);
  background: var(--color-bg-default, #fff);

  /* custom arrow icon*/
  appearance: none;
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

.placeholder-text {
  color: var(--color-text-placeholder, #9CA3AF);
  font-size: 24px;
}

.selected-text {
  color: var(--color-text-default, #1f2937);
  font-size: 24px;
}

.expand-icon {
  position: absolute;
  right: 16px;
  top: 6px;
}

.items {
  display: none;
  position: absolute;
  margin-top: 48px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #E5E7EB);
  background: var(--color-bg-default, #fff);
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  list-style: none;
  width: 300px;
  padding: 2px;
  z-index: 20;
}

.item {
  display: flex;
  cursor: pointer;
  padding: 10px 16px 10px 16px;
  height: 48px;
  gap: 8px;
  align-items: center;
}

.item:hover {
  background-color: var(--color-primary-50, #FCEFE7);
}

.item:hover input.checkbox {
  border: 1px solid var(--color-primary-500, #EC5E2A);
}

input[type='checkbox'].checkbox:checked,
input[type='checkbox'].checkbox:indeterminate {
  background-color: var(--color-primary-500, #EC5E2A);
  border-color: var(--color-primary-500, #EC5E2A);
}
</style>
