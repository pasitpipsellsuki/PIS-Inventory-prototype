<template>
  <div class="table-pagination">
    <div class="item-per-page">
      <!-- <p id="item-per-page-text">แสดงต่อหน้า :</p>
      <select disabled="true" class="item-per-page-selection" ref="limitItemPerPage" @change="onSelectLimitItemPerPage">
        <option value="5">5</option>
        <option default selected value="10">10</option>
        <option value="15">15</option>
      </select> -->
    </div>

    <div class="pagination-section">
      <div class="back-navigation">
        <button id="double-back-button" @click="goToFirstPage">
          <ssk-icon name="solid-chevron-double-left"></ssk-icon>
        </button>
        <button id="back-button" @click="prevPage">
          <ssk-icon name="solid-chevron-left"></ssk-icon>
        </button>
      </div>

      <div class="page-navigation">
        <button v-for="pageNumber in pagesToShow" :key="pageNumber" class="page-navigation-button"
          @click="goToPage(pageNumber)"
          :class="{ 'current-page-navigation-button': pageNumber === productListStore.currentPage }">
          {{ pageNumber }}
        </button>
      </div>

      <div class="next-navigation">
        <button id="next-button" @click="nextPage">
          <ssk-icon name="solid-chevron-right"></ssk-icon>
        </button>
        <button id="double-next-button" @click="goToLastPage">
          <ssk-icon name="solid-chevron-double-right" id="double-next-icon"></ssk-icon>
        </button>
      </div>
    </div>

    <div class="go-to-page">
      <p id="go-to-page-text">ไปที่หน้า:</p>

      <input type="text" id="go-to-page-input" v-model="goToPageInput" @keydown.enter.exact.prevent="goToPageFromInput" />
      <button class="go-to-page-button" @click="goToPageFromInput">
        <ssk-icon name="solid-arrow-right" id="arrow-icon"></ssk-icon>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { SortDirection } from '@/utils/constants'
import { useRoute } from 'vue-router';
import extractParamsProductList from '@/utils/extractParamsProductList';
import router from '@/router';

const productListStore = useProductList()
const route = useRoute()

onMounted(async () => {
  await Initialize()
})

const Initialize = async () => {
  setPagination()

  // eslint-disable-next-line no-useless-catch
  try {
    await getProductItem()
  } catch (e) {
    throw e
  }
}

const limit = ref(10)
const limitItemPerPage = ref(5)
const goToPageInput = ref('1')
const totalPages = computed(() => Math.ceil(productListStore.productItemTotal / limit.value))
const filter = ref({
  keyword: productListStore.productFilter.keyword,
  updatedAtDate: {
    from: '',
    to: ''
  },
  sort: {
    by: 'updated_at',
    createdAtDirection: SortDirection.Descending,
    expriedAtDirection: SortDirection.Descending,
    direction: SortDirection.Descending
  },
  status: ''
})

const pagesToShow = computed(() => {
  const maxPagesToShow = 6
  const pages = []
  const startPage = Math.max(1, productListStore.currentPage - Math.floor(maxPagesToShow / 2))
  const endPage = Math.min(totalPages.value, startPage + maxPagesToShow - 1)

  // If there are more pages to the left, add '...'
  if (startPage > 1) {
    pages.push('...')
  }

  for (let page = startPage; page <= endPage; page++) {
    pages.push(page)
  }

  // If there are more pages to the right, add '...' and the last page
  if (endPage < totalPages.value) {
    pages.push('...')
    pages.push(totalPages.value)
  }

  // If empty list set page to 1
  if (pages.length === 0) {
    pages.push(1)
  }

  return pages
})

const prevPage = () => {
  if (productListStore.currentPage > 1) {
    productListStore.SET_CURRENT_PAGE(productListStore.currentPage - 1)
    productListStore.productFilter.offset = (productListStore.currentPage - 1) * limit.value
    refreshRemoteProductItemData()
    setPageToParams()
  }
}

const nextPage = () => {
  if (productListStore.currentPage < totalPages.value) {
    productListStore.currentPage++
    productListStore.productFilter.offset = (productListStore.currentPage - 1) * limit.value
    refreshRemoteProductItemData()
    setPageToParams()
  }
}

const goToFirstPage = () => {
  productListStore.SET_CURRENT_PAGE(1)
  productListStore.productFilter.offset = 0
  refreshRemoteProductItemData()
  setPageToParams()
}

const goToLastPage = () => {
  productListStore.SET_CURRENT_PAGE(totalPages.value)
  productListStore.productFilter.offset = (productListStore.currentPage - 1) * limit.value
  refreshRemoteProductItemData()
  setPageToParams()
}

const goToPage = (page: any) => {
  if (page !== '...') {
    productListStore.SET_CURRENT_PAGE(page)
    productListStore.productFilter.offset = (page - 1) * limit.value
    refreshRemoteProductItemData()
    setPageToParams()
  }
}

const goToPageFromInput = () => {
  const page = parseInt(goToPageInput.value, 10)

  if (!isNaN(page) && page >= 1 && page <= totalPages.value) {
    productListStore.SET_CURRENT_PAGE(page)
    productListStore.productFilter.offset = (page - 1) * limit.value

    // Refresh data or perform other actions as needed
    refreshRemoteProductItemData()
    setPageToParams()
  } else {
    console.error('Invalid page number')
  }
}

function onSelectLimitItemPerPage(event: any) {
  const itemPerPage = parseInt(event.target.value, 10)
  limitItemPerPage.value = itemPerPage
}

async function refreshRemoteProductItemData() {
  // eslint-disable-next-line no-useless-catch
  try {
    await getProductItem()
  } catch (e) {
    throw e
  }
}

async function getProductItem() {
  try {
    await productListStore.getProductItem(productListStore.productFilter)
  } catch (e: any) {
    if (e.message !== 'canceled') {
      throw e
    }
  }
}

function setPagination() {
  const { params, path } = route
  const queryParam = params.query;
  const querytString = Array.isArray(queryParam) ? queryParam.join('&') : queryParam;
  const param = path !== "/" && queryParam.length > 0 ? extractParamsProductList(querytString) : null;

  if (!queryParam) return resetProductFilter()

  if (param && param.page) {
    const pageNum = parseInt(param.page)
    if (pageNum) {
      const offset = (pageNum - 1) * limit.value
      productListStore.SET_CURRENT_PAGE(pageNum)
      productListStore.SET_PRODUCT_FILTER_OFFSET(offset)
    }
  }
}

function resetProductFilter() {
  productListStore.RESET_PRODUCT_FILTER_KEYWORD()
  productListStore.RESET_PRODUCT_FILTER_TYPE()
}

function setPageToParams() {
  const query = route.params.query;
  const querytString = Array.isArray(query) ? query.join('&') : query;
  const params = extractParamsProductList(querytString);

  let keywordParams = `&keyword=`
  let filterParams = `&filter=`
  let pageParams = `&page=`

  // Empty parmas
  if (query === "") {
    pageParams += productListStore.currentPage
    let queryStr = keywordParams + filterParams + pageParams
    router.push({ path: `/product-list${queryStr}` });
  } else {
    if (params?.keyword) keywordParams += params.keyword
    if (params?.filter) pageParams += params.filter
    pageParams += productListStore.currentPage
    let queryStr = keywordParams + filterParams + pageParams
    router.push({ path: `/product-list${queryStr}` });
  }
}
</script>

<style scoped>
.table-pagination {
  display: flex;
  padding: 20px 24px;
  justify-content: space-between;
  align-items: center;
  flex: 1 0 0;
  align-self: stretch;
}

.item-per-page {
  display: flex;
  width: 200px;
  height: 44px;

  align-items: center;
  justify-items: center;
}

#item-per-page-text {
  width: 79px;
  height: 20px;
  color: var(--color-text-default, #1f2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  margin-right: 8px;
}

.item-per-page-selection {
  /* Reset. */
  border: unset;

  /* Style */
  width: 100%;
  width: 78px;
  height: 44px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #d1d5db);
  background: var(--color-bg-default, #fff);

  /* custom arrow icon*/
  appearance: none;
  background-image: url('/CheveronDown.svg');
  background-repeat: no-repeat;
  background-position: left 42px top 50%;
  background-size: 20px 20px;
  cursor: pointer;

  /* layout */
  padding: 8px 16px;

  /* text */
  overflow: hidden;
  color: var(--color-text-default, #1f2937);
  text-overflow: ellipsis;
  white-space: nowrap;

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.item-per-page-selection:focus,
.item-per-page-selection:active {
  outline: none;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-state-default, #32a9ff);
}

.go-to-page {
  display: flex;
  width: 200px;
  height: 44px;
  align-items: center;
  justify-items: center;

  justify-content: flex-end;
}

#go-to-page-text {
  color: var(--color-text-default, #1f2937);

  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  margin-right: 8px;
}

#go-to-page-input {
  width: 44px;
  height: 44px;

  display: flex;
  padding: 12px var(--space-16-x, 10px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  text-align: center;

  border-radius: 8px 0px 0px 8px;
  border: 1px solid #e5e7eb;
  border-right: none;
  background: var(--color-bg-default, #fff);

  color: var(--color-text-default, #1f2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
}

.go-to-page-button {
  width: 44px;
  height: 44px;

  display: flex;
  padding: 12px;
  justify-content: center;
  align-items: center;
  gap: 10px;

  border-radius: 0px 8px 8px 0px;
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);
}

#arrow-icon {
  width: 20px;
  height: 20px;

  justify-content: center;
  align-items: center;
  gap: 10px;

  color: #6b7280;
}

#arrow-icon:hover {
  cursor: pointer;
}

.pagination-section {
  display: flex;
  flex-direction: row;
}

.page-navigation-button {
  margin-right: 4px;
  height: 44px;

  padding: 12px 16px;
  justify-content: center;
  align-items: center;
  gap: 10px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);

  color: var(--color-text-default, #1f2937);
  font-size: 14px;
  font-style: normal;
  font-weight: 600;

  cursor: pointer;
}

.page-navigation-button:hover {
  color: #ffffff;
  background: var(--color-brand-secondary-6, #ec5e2a);
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid transparent;
}

.current-page-navigation-button {
  color: #ffffff;
  background: var(--color-brand-secondary-6, #ec5e2a);
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid transparent;
}

.back-navigation {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  margin-right: 4px;
}

.next-navigation {
  display: flex;
  align-items: flex-start;
  gap: 4px;
}

#next-button {
  width: 44px;
  height: 44px;

  display: flex;
  padding: 10px;
  justify-content: center;
  align-items: center;
  gap: var(--space-16-x, 16px);

  border-radius: 8px;
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);
  color: #6b7280;
  cursor: pointer;
}

#next-button:hover {
  color: #ffffff;
  background: var(--color-brand-secondary-6, #ec5e2a);
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid transparent;
}

#double-next-button {
  width: 44px;
  height: 44px;

  display: flex;
  padding: 10px;
  justify-content: center;
  align-items: center;
  gap: var(--space-16-x, 16px);

  border-radius: 8px;
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);
  color: #6b7280;
  cursor: pointer;
}

#double-next-button:hover {
  color: #ffffff;
  background: var(--color-brand-secondary-6, #ec5e2a);
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid transparent;
}

#back-button {
  width: 44px;
  height: 44px;

  display: flex;
  padding: 10px;
  justify-content: center;
  align-items: center;
  gap: var(--space-16-x, 16px);

  border-radius: 8px;
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);
  color: #6b7280;
  cursor: pointer;
}

#back-button:hover {
  color: #ffffff;
  background: var(--color-brand-secondary-6, #ec5e2a);
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid transparent;
}

#double-back-button {
  width: 44px;
  height: 44px;

  display: flex;
  padding: 10px;
  justify-content: center;
  align-items: center;
  gap: var(--space-16-x, 16px);

  border-radius: 8px;
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);
  color: #6b7280;
  cursor: pointer;
}

#double-back-button:hover {
  color: #ffffff;
  background: var(--color-brand-secondary-6, #ec5e2a);
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid transparent;
}

.current-page {
  /* Styles for the current page when not hovered */
  color: #ffffff;
  background: var(--color-brand-secondary-6, #ec5e2a);
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid transparent;
}
</style>
