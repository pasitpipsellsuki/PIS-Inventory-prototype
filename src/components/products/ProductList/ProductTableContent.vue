<template>
  <div class="table-content-container">
    <table>
      <thead>
        <tr id="table-row-header">
          <th v-for="(column, index) in headTable" :key="index" id="table-header" class="column-header">
            <input class="input-checkbox" v-if="index === 0" type="checkbox">
            {{ column }}

            <ssk-icon v-if="column !== '' && column !== '#' && column !== 'SKU'" :name="iconName[index]" color="#6B7280"
              class="icon-sort" @click="toggleIcon(index)">
            </ssk-icon>

          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in productItemStore.productItem" :key="index" id="table-row-data">
          <td v-for="(data, columnIndex) in item" :key="columnIndex" id="table-data"
            :class="getTableDataClass(columnIndex)">
            <div v-if="columnIndex === 'id'"><input class="input-checkbox" type="checkbox"></div>
            <img v-if="columnIndex === 'productImage'" :src="data || '/UploadImage.png'" alt="Product Image"
              class="fit-image" />
            <div v-if="columnIndex === 'productName'">{{ truncateText(data) }}</div>
            <div v-if="columnIndex === 'productCode'" class="product-code-column">
              <span>{{ data }}</span>
              <span class="skk-icon-copy" @click="onClickCopyProductCode(data)">
                <ssk-icon name="outline-clipboard-document" Size="xs"></ssk-icon>
              </span>
            </div>
            <div v-if="columnIndex === 'productDate'">{{ isoToDate(data) }} {{ isoToTime(data) }}</div>
            <span
              v-if="columnIndex !== 'productImage' && columnIndex !== 'productCode' && columnIndex !== 'productDate' && columnIndex !== 'id' && columnIndex !== 'productName'">{{
                data }}</span>
            <div id="table-data-action" v-if="columnIndex === 'productAction'">
              <Menu>
                <MenuButton class="icon-action"><ssk-icon name="solid-ellipsis-vertical"></ssk-icon></MenuButton>
                <MenuItems class="modal">
                  <MenuItem v-for="obj in menuEditItem" :key="obj.name" as="div" class="edit-product-option"
                    @click="onEditProduct(obj.name, item.id)">
                  {{ obj.name }}
                  </MenuItem>
                </MenuItems>
              </Menu>
            </div>
          </td>
        </tr>
      </tbody>

      <div v-if="!productItemStore.productItem.length" class="no-table-content">
        <div id="no-table-content-inner-box">
          <img src="/Search.svg">
          <p id="no-table-content-text">ไม่มีรายการสินค้า กรุณาเพิ่มสินค้าใหม่</p>
          <ssk-button themeColor="secondary" variant="outline" @click="navigateToAddProduct">
            <ssk-icon name="solid-plus-small"></ssk-icon>
            เพิ่มสินค้า
          </ssk-button>
        </div>
      </div>
    </table>
    <BaseDialogConfirm :isOpenDialog="deleteModel.show" :dialogTitle="deleteModel.title" :dialogText="deleteModel.text"
      @close="confrimModalDelete" @confirm="closeModalDelete" />
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router';
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { isoToDate, isoToTime } from '@/plugins/filters/date';
import { truncateText } from '@/plugins/filters/text';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
import BaseDialogConfirm from '@/components/basecomponents/BaseDialogConfirm.vue'
import type { ProductItemParams } from '@/entity/Interface/Product/ProductItemParams';


const productItemStore = useProductList()
const router = useRouter();

const sort_dir = ref("");
const sort_by = ref("")

const deleteModel = ref({
  show: false,
  title: "ลบสินค้า",
  text: "คุณต้องการลบสินค้าหรือไม่",
})

let productIdOnDelete = ref("")

const iconName =
  ref(
    ["solid-bars-arrow-down",
      "solid-bars-arrow-down",
      "solid-bars-arrow-down",
      "solid-bars-arrow-down",
      "solid-bars-arrow-down",
      "solid-bars-arrow-down",
      "solid-bars-arrow-down",
      "solid-bars-arrow-down"]);

const headTable = [
  "",
  "",
  "ชื่อสินค้า / บริการ",
  "รหัสสินค้า",
  "ราคา",
  "ประเภท",
  "อัปเดตล่าสุด",
  ""]

const headersName = [
  "id",
  "productImage",
  "name",
  "code",
  "price",
  "type",
  "updated_at",
  "actioncolumn"]

const menuEditItem = [
  { name: 'แก้ไขสินค้า', productId: '' },
  { name: 'ลบสินค้า', productId: '' }
]

const toggleIcon = (index: number) => {

  iconName.value[index] = (iconName.value[index] === "solid-bars-arrow-down") ? "solid-bars-arrow-up" : "solid-bars-arrow-down";
  sort_by.value = headersName[index];
  sort_dir.value = (iconName.value[index] === "solid-bars-arrow-down") ? "asc" : "desc";
  const query: ProductItemParams = {
    offset: 0,
    limit: 10,
    sortDir: sort_dir.value,
    sortBy: sort_by.value,
    keyword: productItemStore.productFilter.keyword,
    type: productItemStore.productFilter.type,
    updated_at: ''
  }
  productItemStore.SET_PRODUCT_FILTER(query)
  productItemStore.SET_CURRENT_PAGE(1)
  productItemStore.getProductItem(productItemStore.productFilter)
}

const getTableDataClass = (columnIndex: string) => {
  return `table-${columnIndex}`;
};

async function onClickCopyProductCode(productCode: string) {
  try {
    const textToCopy = productCode;
    await navigator.clipboard.writeText(textToCopy);
    //@TODO Post API to success message to the user
  } catch (error) {
    console.error('Error copying text to clipboard:', error);
    //@TODO Post API show an error message to the user
  }
}

function navigateToAddProduct() {
  // deleteModel.value.show = true
  router.push('/select-product-type');
}

function onEditProduct(name: string, productID: string) {
  productIdOnDelete.value = productID;

  if (name === 'แก้ไขสินค้า') {
    const route = {
      name: 'edit-product',
      params: {
        id: productID,
      },
    };
    router.push(route);
  }

  if (name === 'ลบสินค้า') {
    deleteModel.value.show = true;
  }
}

async function confrimModalDelete() {
  await productItemStore.deleteProductById(productIdOnDelete.value)
  refreshRemoteProductItemData()
  deleteModel.value.show = false
}

function closeModalDelete() {
  deleteModel.value.show = false
}

async function refreshRemoteProductItemData() {
  // eslint-disable-next-line no-useless-catch
  try {
    await getProductItem()
    nextTick()
  } catch (e) {
    throw e
  }
}

async function getProductItem() {

  if ((productItemStore.productItemTotal - 1) % 10 === 0) {
    const offsetValue = productItemStore.productItemTotal - 11;
    const params = {
      offset: offsetValue,
      limit: 10,
      sortDir: productItemStore.productFilter.sortDir,
      sortBy: productItemStore.productFilter.sortBy,
      keyword: productItemStore.productFilter.keyword,
      type: productItemStore.productFilter.type,
      updated_at: productItemStore.productFilter.updated_at
    };
    if (productItemStore.currentPage > 0) {
      productItemStore.currentPage -= 1
      if (productItemStore.currentPage == 0) {
        productItemStore.currentPage = 1
      }
    }
    productItemStore.SET_PRODUCT_FILTER(params);
  }

  const params = productItemStore.productFilter
  productItemStore.SET_PRODUCT_FILTER(params)
  try {
    await productItemStore.getProductItem(productItemStore.productFilter)
  } catch (e: any) {
    if (e.message !== 'canceled') {
      throw e
    }
  }
}
</script>

<style scoped>
/* Base Styles */
.icon-action:hover,
.icon-sort:hover {
  position: relative;
  cursor: pointer;
}

.icon-action {
  border: none;
  background-color: white;
}

.table-content-container {
  /* width: 1274px; */
  width: 100%;
  height: 764px;
  display: flex;
}

table {
  width: 100%;
  height: 764px;
  border-collapse: collapse;
  table-layout: auto;
}

th {
  display: flex;
  padding: 12px 24px;
  align-items: center;
  gap: 8px;
  align-self: stretch;
  background: var(--color-bg-default-darker, #F9FAFB);
}


#table-header {
  display: flex;
  height: 48px;
  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

#table-row-header {
  display: flex;
  height: 48px;
}

.column-header {
  width: 100%;
}

.column-header:nth-child(1) {
  width: 4%;
}

.column-header:nth-child(2) {
  width: 4%;
}

.column-header:nth-child(3) {
  width: 16%;
  justify-self: start;
  padding: 0 0 0 4px;
  align-items: center;
}

.column-header:nth-child(4) {
  width: 16%;
  justify-self: start;
  padding: 0 0 0 16px;
  align-items: center;
}

.column-header:nth-child(5) {
  width: 16%;
  justify-self: start;
  padding: 0 0 0 30px;
  align-items: center;
}

.column-header:nth-child(6) {
  width: 16%;
  justify-self: start;
  padding: 0 0 0 40px;
  align-items: center;
}

.column-header:nth-child(7) {
  width: 16%;
  justify-self: start;
  padding: 0 0 0 54px;
  align-items: center;
}

.column-header:nth-child(8) {
  width: 16%;
}

#header-action {
  height: 42px;
  display: flex;
  padding: 12px 24px;
  align-items: flex-end;
  gap: 8px;
  align-self: stretch;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

#table-data {
  max-height: 72px;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
  display: flex;
  align-items: center;
  font-size: 24px;
}

#table-row-data {
  width: 100%;
  height: 72px;
  display: flex;
  align-items: center;

  /* Font in Data Table */
  font-family: DB HeaventRounded;
  font-size: 24px;
}

.table-id {
  display: flex;
  justify-content: center;
  gap: 8px;
  color: var(--color-text-secondary, #6B7280);
  padding: var(--space-16-x, 16px) 17px;
}

.table-id,
.table-productImage,
.table-productName,
.table-productCode,
.table-productSKU,
.table-productPrice,
.table-productType,
.table-productDate {
  display: flex;
  height: 72px;
  align-self: stretch;
  align-items: center;
}

.table-id {
  width: 4%;
  justify-content: center;
}

.table-productImage {
  width: 4%;
}

.table-productName {
  width: 16%;
}

.table-productCode {
  width: 16%;
}

.table-productPrice {
  width: 16%;
}

.table-productType {
  width: 16%;
}

.table-productDate {
  width: 16%;
}

#table-data-action {
  width: 230px;
  display: flex;
  height: 72px;
  padding: 12px 24px;
  justify-content: end;
  gap: 4px;
}

/* No Content Styles */
.no-table-content {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

#no-table-content-inner-box {
  width: 132px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  color: var(--color-text-secondary, #6B7280);
  text-align: center;
}

#no-table-content-text {
  color: var(--color-text-secondary, #6B7280);
  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

/* Product Code Column Styles */
.product-code-column {
  display: flex;
  justify-content: space-between;
}

.product-code-column .skk-icon-copy ssk-icon {
  display: none;
  width: 16px;
  height: 16px;
  margin-bottom: 8px;
}

.product-code-column:hover .skk-icon-copy ssk-icon {
  display: block;
  cursor: pointer;
}

/* Image Styles */
.fit-image {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
}

/* Text Styles */
.table-productName,
.table-productCode,
.table-productSKU,
.table-productPrice,
.table-productType,
.table-productDate {
  color: var(--color-text-default, #1F2937);
}

.table-productCode,
.table-productSKU,
.table-productPrice,
.table-productType,
.table-productDate {
  color: #6B7280;
}

.modal {
  display: flex;
  flex-direction: column;
  width: 102px;
  height: 104px;
  align-items: center;
  justify-content: space-between;


  padding: 18px 14px;

  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  background: var(--color-bg-default, #FFF);

  position: absolute;

  z-index: 1001;

  background: white;

  color: var(--color-text-default, #1F2937);

  /* DB HeaventRounded/Base/24px - Regular */
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  /* 24px */
}

.edit-product-option {
  max-height: 48px;
  width: 100%;
  margin-bottom: 5px;
  cursor: pointer;
}

.input-checkbox {
  width: 20px;
  height: 20px;
  margin-right: 8px;
  border-radius: 4px;
}
</style>