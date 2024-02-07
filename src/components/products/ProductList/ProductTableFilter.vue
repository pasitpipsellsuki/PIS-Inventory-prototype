<template>
  <div class="table-filter-container">
    <div class="left-container">
      <!-- <select class="product-category-selection">
        <option default selected>หมวดหมู่สินค้า</option>
        <option>หมวดหมู่ 1</option>
        <option>หมวดหมู่ 2</option>
      </select> -->

      <div id="productType" class="product-type-selection" @click="onSelectProductType">
        <span class="product-type-selection-text">{{ productType }}</span>
      </div>
      <ul class="items">
        <li class="item" @click="updateProductType('ผลิตภัณฑ์')">
          <input v-model="phisical" class="checkbox" type="checkbox" style="margin-right: 10px;margin-bottom: 16px;" />
          <ssk-text size="md" color="black.900">ผลิตภัณฑ์</ssk-text>
        </li>
        <li class="item" @click="updateProductType('ดิจิตอล')">
          <input v-model="digital" class="checkbox" type="checkbox" style="margin-right: 10px;margin-bottom: 16px;" />
          <ssk-text size="md" color="black.900">ดิจิตอล</ssk-text>
        </li>
        <li class="item" @click="updateProductType('บริการ')">
          <input v-model="service" class="checkbox" type="checkbox" style="margin-right: 10px;" />
          <ssk-text size="md" color="black.900">บริการ</ssk-text>
        </li>
      </ul>

      <div id="input-container">
        <input id="search-field" v-model="searchfield" placeholder="ชื่อสินค้า,ตัวเลือกสินค้า,รหัสสินค้า"
          @input="Search" />
        <img src="/MagnifyingGlass.svg" id="input-img" />
      </div>
    </div>

    <!-- <div class="right-container">
      <select class="product-filter-selection">
        <option default selected>Fliter</option>
      </select>
    </div> -->
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductList } from '@/stores/ProductList/ProductListModule'

const productItemStore = useProductList()
const searchfield = ref('')
const productType = ref('')
const phisical = ref(false)
const digital = ref(false)
const service = ref(false)

let timer: ReturnType<typeof setTimeout>;
const Search = () => {
  clearTimeout(timer);
  // productItemStore.SET_PRODUCT_FILTER(searchfield.value)
  timer = setTimeout(() => {
    const query: any = {
      ...productItemStore.productFilter,// ใช้ spread operator ในการรวมค่า
      keyword: searchfield.value,
      offset: 0
    }
    productItemStore.SET_CURRENT_PAGE(1)
    productItemStore.SET_PRODUCT_FILTER(query)
    productItemStore.getProductItem(productItemStore.productFilter)
  }, 500);
};

function onSelectProductType() {
  const items = document.querySelector('.items') as HTMLElement
  if (items.style.display === 'block') {
    items.style.display = 'none'
  } else {
    items.style.display = 'block'
  }
}

function updateProductType(type: string) {
  if (type === 'ผลิตภัณฑ์') {
    phisical.value = !phisical.value
  }

  if (type === 'ดิจิตอล') {
    digital.value = !digital.value
  }

  if (type === 'บริการ') {
    service.value = !service.value
  }

  if (phisical.value && digital.value && service.value) {
    productType.value = 'ทุกประเภทสินค้า'
  }

  if (phisical.value && digital.value && !service.value) {
    productType.value = 'ผลิตภัณฑ์, ดิจตอล'
  }

  if (phisical.value && !digital.value && service.value) {
    productType.value = 'ผลิตภัณฑ์, บริการ'
  }

  if (!phisical.value && digital.value && service.value) {
    productType.value = 'ดิจตอล, บริการ'
  }

  if (phisical.value && !digital.value && !service.value) {
    productType.value = 'ผลิตภัณฑ์'
  }

  if (!phisical.value && digital.value && !service.value) {
    productType.value = 'ดิจตอล'
  }

  if (!phisical.value && !digital.value && service.value) {
    productType.value = 'บริการ'
  }

  if (!phisical.value && !digital.value && !service.value) {
    productType.value = 'ทุกประเภทสินค้า'
  }
}

onMounted(() => {
  productType.value = 'ทุกประเภทสินค้า'
})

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
  min-width: 160px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-hover, #d1d5db);
  background: var(--color-bg-default, #fff);
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  z-index: 1;
  list-style: none;
  padding: 20px;
  margin-top: 48px;
  width: 300px;
  height: 136px;

  /* font */
  font-family: DB HeaventRounded;
  font-size: 23px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.item {
  display: flex;
  cursor: pointer;
}

.checkbox {
  width: 20px;
  height: 20px;
}
</style>
