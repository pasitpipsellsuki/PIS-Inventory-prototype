<template>
  <div class="table-filter-container">
    <div class="left-container">
      <div id="productType" class="product-type-selection" @click="onSelectProductType">
        <span class="product-type-selection-text">{{ productType }}</span>
      </div>
      <div class="items">
        <li class="item" @click="onSelectFilter(PHYSICAL)">
          <input v-model="physical" class="checkbox checkmark" type="checkbox" />
          <ssk-text size="md" color="black.900">ผลิตภัณฑ์</ssk-text>
        </li>
        <li class="item" @click="onSelectFilter(DIGITAL)">
          <input v-model="digital" class="checkbox" type="checkbox" />
          <ssk-text size="md" color="black.900">ดิจิทัล</ssk-text>
        </li>
        <li class="item" @click="onSelectFilter(SERVICE)">
          <input v-model="service" class="checkbox" type="checkbox" />
          <ssk-text size="md" color="black.900">บริการ</ssk-text>
        </li>
      </div>

      <div id="input-container">
        <input id="search-field" v-model="keyword" placeholder="ชื่อสินค้า, ตัวเลือกสินค้า, รหัสสินค้า"
          @input="onInputKeyword" />
        <img src="/MagnifyingGlass.svg" id="input-img" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useCounterStore } from '@/stores/ProductList/counter';
import { useRoute } from 'vue-router';
import extractParamsProductList from '@/utils/extractParamsProductList'
import router from '@/router';
import type { ParamProductList } from '@/entity/Type/params/ProductListPage';

const ALL_PRODUCT_TYPE = 'ทุกประเภทสินค้า'
const productItemStore = useProductList()
const keyword = ref('')
const productType = ref('เลือกประเภทสินค้า')
const productTypeForSearch = ref('')
const physical = ref(false)
const digital = ref(false)
const service = ref(false)
const counter = useCounterStore();
const route = useRoute()

const PHYSICAL = 'ผลิตภัณฑ์'
const DIGITAL = 'ดิจิทัล'
const SERVICE = 'บริการ'

onMounted(() => {
  setPathToProductList()
  setProductType(getExtractParams())
  setKeyword(getExtractParams())
})

function setPathToProductList() {
  const { path } = route
  if (path === "/") router.push("product-list")
}

function setProductType(param: ParamProductList | null) {
  if (param && param.filter) {
    productTypeForSearch.value = param.filter
    setEachTypeFilter(param.filter)
    productItemStore.SET_PRODUCT_FILTER_TYPE(productTypeForSearch.value)
  }
}

function setKeyword(param: ParamProductList | null) {
  if (param && param.keyword) {
    keyword.value = param.keyword;
    productItemStore.SET_PRODUCT_FILTER_KEYWORD(param.keyword);
  }
}

function getExtractParams(): ParamProductList | null {
  const { params, path } = route
  const query = params.query;
  const querytString = Array.isArray(query) ? query.join('&') : query;
  const paramsExtracted = path !== "/" && query.length > 0 ? extractParamsProductList(querytString) : null;
  return paramsExtracted
}

function setEachTypeFilter(params: string) {
  const arrParams = params.split(',')
  for (const param of arrParams) {
    updateProductType(param)
  }
}

let timer: ReturnType<typeof setTimeout>;
const Search = () => {
  clearTimeout(timer);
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

function onSelectFilter(type: string) {
  updateProductType(type)
  setFilterToParams(type)
  Search()
}

function setFilterToParams(type: string) {
  const queryParam = route.params.query;
  const querytString = Array.isArray(queryParam) ? queryParam.join('&') : queryParam;
  const params = extractParamsProductList(querytString);

  let keywordParams = `&keyword=`
  let filterParams = `&filter=`
  let pageParams = `&page=`

  if (queryParam === "") {
    filterParams += type
    let queryStr = keywordParams + filterParams + pageParams
    router.push({ path: `/product-list${queryStr}` });
  } else {
    if (params?.keyword) keywordParams += params.keyword
    filterParams += getParmsFilter()
    let queryStr = keywordParams + filterParams + pageParams
    router.push({ path: `/product-list${queryStr}` });
  }
}

function getParmsFilter(): string {
  let result = []

  for (const filter of productTypeForSearch.value.split(',')) {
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
    productType.value = 'เลือกประเภทสินค้า'
    productTypeForSearch.value = ''
  }
}

function onInputKeyword() {
  setKeywordToParams()
  Search()
}

function setKeywordToParams() {
  const queryParam = route.params.query;
  const querytString = Array.isArray(queryParam) ? queryParam.join('&') : queryParam;
  const params = extractParamsProductList(querytString);

  let keywordParams = `&keyword=`
  let filterParams = `&filter=`
  let pageParams = `&page=`

  if (queryParam === "") {
    keywordParams += keyword.value
    let queryStr = keywordParams + filterParams + pageParams
    router.push({ path: `/product-list${queryStr}` });
  } else {
    if (params?.filter) filterParams += params.filter
    keywordParams += keyword.value
    let queryStr = keywordParams + filterParams + pageParams
    router.push({ path: `/product-list${queryStr}` });
  }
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
  z-index: 1;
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

li:hover .checkbox {
  border: 1px solid #32a9ff;
}
</style>
