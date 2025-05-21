<template>
  <div>
    <table>
      <thead>
        <tr id="table-row-header">
          <th class="column-header" v-for="(column, index) in headTable" :key="index">
            <input class="input-checkbox" v-if="index === 0" type="checkbox" @click="selectAll" v-model="allSelected">
            <div
              :class="{ 'flex': true, 'flex-justify-center': column === 'ราคา' || column === 'ประเภท' || column === 'อัปเดตล่าสุด' }">
              <span class="mr-8">{{ column }}</span>
            </div>
          </th>
        </tr>
      </thead>
      <tbody v-if="productItemStore.productItem.length">
        <template v-for="(item, index) in productItemStore.productItem" :key="index">
          <tr id="table-row-data">
            <td v-for="(data, columnIndex) in item" :key="columnIndex" id="table-data"
              :class="getTableDataClass(columnIndex)">
              <div class="id-container" v-if="columnIndex === 'id'">
                <input type="checkbox" v-model="itemIds" @click="select" :value="data">
              </div>
              <div class="image-container" v-if="columnIndex === 'productImage'">
                <img :src="data || '/UploadImage.png'" alt="Product Image" class="fit-image" />
              </div>
              <div v-if="columnIndex === 'productExpandAction'" class="product-expand-column">
                <ssk-icon class="icon-outline-chevron-down" name="outline-chevron-down" size="sm"
                  v-if="!openedElementsIndex.includes(item.productCode) && item.productVariantDetails.length"
                  @click="toggleExpnadedRow(item.productCode)"></ssk-icon>
                <ssk-icon class="icon-outline-chevron-up" name="outline-chevron-up" size="sm"
                  v-if="openedElementsIndex.includes(item.productCode) && item.productVariantDetails.length"
                  @click="toggleExpnadedRow(item.productCode)"></ssk-icon>
              </div>
              <div v-if="columnIndex === 'productCode'" class="product-code-column">
                <span>{{ data }}</span>
              </div>
              <div v-if="columnIndex === 'productName'">
                <div class="product-name">
                  {{ truncateText(data) }}
                </div>
                <div v-if="item.productVariantDetails.length" style="font-size: 18px; color: #6B7280;">
                  {{ item.productVariantDetails.length }} ตัวเลือกสินค้า
                </div>


              </div>
              <div class="productPrice" v-if="columnIndex === 'productPrice'">
                <div v-if="!item.productVariantDetails.length">
                  {{ formatNumberWithComma(convertNumberToString(data)) }}

                </div>
                <div v-if="item.productVariantDetails.length">
                  <div>
                    {{ calculateMinMaxPrice(item.productVariantDetails) }}
                  </div>
                </div>
              </div>
              <div class="productDate" v-if="columnIndex === 'productDate'">
                <div>{{ isoToDate2(data) }}</div>
                <div class="f-18">{{ isoToTime2(data) }}</div>
              </div>
              <div class="productType" v-if="columnIndex === 'productType'">
                <ssk-icon v-if="data === 'ผลิตภัณฑ์'" style="margin-bottom: -12px;" name="solid-shopping-bag"
                  Size="md"></ssk-icon>
                <ssk-icon v-if="data === 'ดิจิทัล'" style="margin-bottom: -12px;" name="solid-qr-code"
                  Size="md"></ssk-icon>
                <ssk-icon v-if="data === 'บริการ'" style="margin-bottom: -12px;" name="solid-users"
                  Size="md"></ssk-icon>{{
                    data }}
              </div>
              <span v-if="!columnIndexArray.includes(columnIndex)">{{ data }}</span>
              <div class="column-action" id="table-data-action" v-if="columnIndex === 'productAction'">
                <Menu>
                  <MenuButton class="icon-action"><ssk-icon name="solid-ellipsis-vertical"></ssk-icon></MenuButton>
                  <MenuItems class="modal">
                    <MenuItem v-for="obj in menuEditItem" :key="obj.name" as="div" class="edit-product-option"
                      @click="selectMenuEditProduct(obj.action, item.id, item.productName)">
                    {{ obj.name }}
                    </MenuItem>
                  </MenuItems>
                </Menu>
              </div>
            </td>
          </tr>

          <tr v-show="openedElementsIndex.includes(item.productCode)" class="collapsableDiv"
            v-for="(itemInExpanderRow, index1) in item.productVariantDetails" :key="index1">
            <td v-for="(data, columnIndex) in item" :key="columnIndex" id="table-data"
              :class="getTableDataClass(columnIndex)">

              <div class="id-container" v-if="columnIndex === 'id'">
              </div>

              <div class="image-container" v-if="columnIndex === 'productImage'" style="padding-left: 10px;">
                <IconVector450 style="margin-top: -25px; padding-right: 2px;" />
                <img :src="itemInExpanderRow.images[0]?.image_url || '/UploadImage.png'" alt="Product Image"
                  class="fit-image" />
              </div>

              <div v-if="columnIndex === 'productExpandAction'" class="product-expand-column">
              </div>

              <div v-if="columnIndex === 'productCode'" class="product-code-column">
                <span>{{ itemInExpanderRow.sku }}</span>
              </div>

              <div v-if="columnIndex === 'productName'" style="color: #1F2937;">{{ itemInExpanderRow.name }}</div>

              <div class="productPrice" v-if="columnIndex === 'productPrice'">
                {{ formatNumberWithComma(convertNumberToString(itemInExpanderRow.price)) }}
              </div>
              <div class="productDate" v-if="columnIndex === 'productDate'">
              </div>
              <span v-if="!columnIndexArray.includes(columnIndex)">{{ data }}</span>
            </td>
          </tr>

        </template>

      </tbody>
    </table>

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

    <DeleteModal id="modal-delete" @close="closeModalDelete" @confirm="confrimModalDelete(productIdOnDelete)">
      <template #modal-body-content-bottom>
        <p class="modal-text-body-content-bottom-title">
          <span style="font-weight: 500;">ลบสินค้า</span>
        </p>
        <p class="modal-text-body-content-bottom">
          ลบ <span style="font-weight: 500;">{{ deletedProductName }}</span> ใช่หรือไม่
        </p>
      </template>
      <template #first-button>
        <div class="modal-button">
          <ssk-button class="cancel-button-stay" variant="outline" themeColor="gray" Size="md" fontWeight="medium"
            Width="full" @click="closeModalDelete">
            ยกเลิก
          </ssk-button>
        </div>
      </template>

      <template #second-button>
        <div class="modal-button">
          <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" fontWeight="medium"
            Width="full" @click="confrimModalDelete(productIdOnDelete)">
            ลบ
          </ssk-button>
        </div>
      </template>
    </DeleteModal>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router';
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useIframe } from "@/stores/Iframe/Iframe"
import { isoToDate2, isoToTime2 } from '@/plugins/filters/date';
import { truncateText } from '@/plugins/filters/text';
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'

import DeleteModal from "@/components/modals/DeleteModal.vue"

import type { ProductItemParams } from '@/entity/Interface/Product/ProductItemParams';
import type { MenuEditItem, MenuEditList } from '@/entity/Type/Product/ProductList';
import type { RouterQueryPath } from '@/entity/Type/queryString/RouterQuery'

import { generateRandomProductCodeString } from "@/utils/generateRandomProductCode";
import { validateEvent } from "@/utils/IFrameEvent/dataEventPayloadValidation";


const WHITE_LIST_URL = import.meta.env.VITE_APP_WHITE_LIST_URL
const whiteListArray = WHITE_LIST_URL.split(',');
import IconVector450 from '@/components/icons/IconVector450.vue'
import { useToast } from '@/stores/Toast/ToastModule';
import { sentEventToParentBrowser } from '@/utils/common';

const productItemStore = useProductList()
const storeIframe = useIframe();
const router = useRouter();
const toastStore = useToast()
const route = useRoute();

const deletedProductName = ref("");
const sort_dir = ref("");
const sort_by = ref("")

const deleteModel = ref({
  show: false,
  title: "ลบสินค้า",
  text: "คุณต้องการลบสินค้าหรือไม่",
})

let productIdOnDelete = ref("")

const allSelected = ref(false)
const itemIds = ref([])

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
  "",
  "รหัสสินค้า",
  "ราคา",
  "ประเภท",
  "อัปเดตล่าสุด",
  ""]

const headersName = [
  "id",
  "productImage",
  "name",
  "actionExpand",
  "code",
  "price",
  "type",
  "updated_at",
  "actioncolumn"]

const columnIndexArray = [
  "productImage",
  "productDate",
  "productCode",
  "id",
  "productName",
  "productPrice",
  "productType",
  "productVariantDetails"
]

const menuEditItem: MenuEditItem[] = [
  { name: 'แก้ไขสินค้า', productId: '', action: "EDIT" },
  { name: 'ลบสินค้า', productId: '', action: "DELETE" }
]

enum ProductEditAction {
  EDIT = 'EDIT',
  DELETE = 'DELETE'
}

const openedElementsIndex: any = ref([]);

function toggleExpnadedRow(productCode: string) {
  const indexOfProductCode = openedElementsIndex.value.indexOf(productCode);

  if (indexOfProductCode !== -1) {
    openedElementsIndex.value.splice(indexOfProductCode, 1);
  } else {
    openedElementsIndex.value.push(productCode);
  }

}

const toggleIcon = (index: number) => {

  iconName.value[index] = (iconName.value[index] === "solid-bars-arrow-down") ? "solid-bars-arrow-up" : "solid-bars-arrow-down";
  sort_by.value = headersName[index];
  sort_dir.value = (iconName.value[index] === "solid-bars-arrow-down") ? "desc" : "asc";
  const query: ProductItemParams = {
    offset: 0,
    limit: 10,
    sortDir: sort_dir.value,
    sortBy: sort_by.value,
    keyword: productItemStore.productFilter.keyword,
    type: productItemStore.productFilter.type,
    refId: storeIframe.refId,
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
  } catch (error) {
    console.error('Error copying text to clipboard:', error);
  }
}

function navigateToAddProduct() {
  productItemStore.productItemById.productName = ''
  productItemStore.productItemById.productDescription = ''
  productItemStore.productItemById.productCode = generateRandomProductCodeString(16)
  productItemStore.productItemById.productImage = [{ id_index: 0, id: 1, content: 'add-image-template', image_url: '' }]
  productItemStore.productItemById.productPrice = ''
  productItemStore.productItemById.productVariantOption = [{ _id: '', variant: '', subVariant: [], isErr: false }]
  productItemStore.productItemById.productVariantDetails = ['']

  const { appName, pageAddProduct } = storeIframe
  if (appName) {
    const url = new URL(pageAddProduct as string)
    const data = {
      topic: 'pis.product.redirect',
      sender: 'pis.product',
      payload: { origin: url.origin, path: url.pathname }
    }
    window.parent.postMessage(JSON.stringify(data), '*');
    return
  }

  router.push({ path: '/select-product-type', query: { ref_id: storeIframe.refId } });
}

function selectMenuEditProduct(type: MenuEditList, productID: string, productName: string) {
  switch (type) {
    case ProductEditAction.EDIT:
      navigateToEditProduct(productID)
      break;

    case ProductEditAction.DELETE:
      openModalDeleteProduct(productID, productName)
      break;
  }
}

function navigateToEditProduct(productID: string) {
  const route: RouterQueryPath = {
    name: 'edit-product',
    params: { id: productID, },
    query: { ref_id: storeIframe.refId }
  };

  router.push(route);
}

function openModalDeleteProduct(productID: string, productName: string) {
  const otherPlatform = storeIframe.appName !== ""

  if (otherPlatform) {
    openModalDeleteProductOtherPlatform(productID, productName);
    return
  }
  openModalDeleteProductPIS(productID, productName);
}

function openModalDeleteProductOtherPlatform(id: string, productName: string) {
  window.parent.postMessage(JSON.stringify({
    topic: 'pis.product.list.remove',
    sender: 'pis.product',
    payload: {
      "modal": {
        "message": "คุณต้องการลบสินค้าหรือไม่",
        "icon": {
          "name": "warning",
          "color": "ssk-color-red"
        },
        "data": { id, productName }
      }
    }
  }), '*');
}

function openModalDeleteProductPIS(productID: string, productName: string) {
  setDeleteProductId(productID)
  setDeleteProductName(productName)
  openModalDelete()
}

window.addEventListener('message', (event) => {
  const isValidEvent = validateEvent(event, whiteListArray)

  if (isValidEvent) {
    const jsonData = JSON.parse(event.data)
    if (jsonData.topic === "sellercenter.product.list.remove.reply") {
      confrimModalDelete(jsonData.payload.data.id)
    }
  }
});

function setDeleteProductId(id: string) {
  productIdOnDelete.value = id;
}

function setDeleteProductName(name: string) {
  deletedProductName.value = name;
}

function openModalDelete() {
  const modalDelete1 = document.getElementById("modal-delete")
  const isShow = modalDelete1?.hasAttribute('show')
  if (modalDelete1 && !isShow) modalDelete1?.setAttribute('show', '')
}

function openToastDeleteProduct(isSuccess: boolean) {
  const otherPlatform = storeIframe.appName;

  if (otherPlatform) {
    const toastMessage = toastStore.GET_TOAST_MESSAGE('deleteProduct', isSuccess)
    openToastOtherPlatform(toastMessage, isSuccess);
    return
  }

  productItemStore.SET_IS_OPEN_TOAST_DELETE_PRODUCT(true)
  closeToastDeleteProduct()
}

function openToastOtherPlatform(msg: string, isSuccess: boolean = true) {
  const topic = "pis.product.remove";
  const sender = 'pis.product';
  const payload = {
    "toast": {
      "message": msg,
      "type": isSuccess ? "success" : "error",
      "icon": {
        "style": "round",
        "color": isSuccess ? "success" : "danger",
        "icon": "solid-exclamation-circle"
      }
    }
  }

  sentEventToParentBrowser(topic, sender, payload)
}

function closeToastDeleteProduct() {
  setTimeout(() => {
    productItemStore.SET_IS_OPEN_TOAST_DELETE_PRODUCT(false)
  }, 3000)
}

async function confrimModalDelete(id: string) {
  try {
    await productItemStore.deleteProductById(id)
    openToastDeleteProduct(true)
  } catch (error) {
    console.error("error on delete product", error)
  } finally {
    refreshRemoteProductItemData()
    closeModalDelete()
  }
}

function closeModalDelete() {
  deletedProductName.value = ""

  const modalDelete1 = document.getElementById("modal-delete")
  modalDelete1?.removeAttribute("show")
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
      offset: offsetValue < 0 ? 0 : offsetValue,
      limit: 10,
      sortDir: productItemStore.productFilter.sortDir,
      sortBy: productItemStore.productFilter.sortBy,
      keyword: productItemStore.productFilter.keyword,
      type: productItemStore.productFilter.type,
      refId: storeIframe.refId,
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

function selectAll() {
  allSelected.value = !allSelected.value
  if (allSelected.value) {
    for (let item in productItemStore.productItem) {
      const id = productItemStore.productItem[item].id as never
      itemIds.value.push(id)
    }
  } else {
    itemIds.value = []
  }
}

function select() {
  allSelected.value = false
}

const replaceSlashWithSpace = (text: string) => {
  return text.replace(/\//g, ' ');
};

function formatNumberWithComma(number: string): string {
  return number.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function convertNumberToString(number: number): string {
  return Number.isInteger(number) ? number.toString() : number.toFixed(2);
}

function calculateMinMaxPrice(products: { price: number }[]): string {
  const numProducts = products.length;

  if (numProducts === 0) return "";

  const prices: number[] = products.map(product => product.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const formattedMinPrice = formatNumberWithComma(convertNumberToString(minPrice));
  const formattedMaxPrice = formatNumberWithComma(convertNumberToString(maxPrice));

  return numProducts === 1 || minPrice === maxPrice ? formattedMinPrice : `${formattedMinPrice} - ${formattedMaxPrice}`;
}

</script>

<style scoped>
@import '../../../assets/input.css';

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  height: 48px;
  color: var(--color-text-default, #1F2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
  background-color: #F9FAFB;
}

th:first-child {
  border-left: 1px solid var(--color-stroke-divider, #E5E7EB);
}

th:last-child {
  border-right: 1px solid var(--color-stroke-divider, #E5E7EB);
}

.column-header:nth-child(1) {
  width: 58px;
}

.column-header:nth-child(2) {
  width: 96px;
}

.column-header:nth-child(3) {
  width: 487px;
}

.column-header:nth-child(4) {
  width: 74px;
}

.column-header:nth-child(5) {
  width: 339px;
}


.fit-image {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-stroke-default, #E5E7EB);
  color: #1F2937;
}

#table-row-data {
  width: 100%;
  height: 76px;
  font-family: DB HeaventRounded;
  font-size: 24px;
  color: #6B7280;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
}

.no-table-content {
  margin: 100px 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

#no-table-content-inner-box {
  width: 100%;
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

.product-code-column {
  display: flex;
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
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  margin-top: 150px;
}

.edit-product-option {
  max-height: 48px;
  width: 100%;
  margin-bottom: 5px;
  cursor: pointer;
}

.icon-action:hover,
.icon-sort:hover {
  position: relative;
  cursor: pointer;
}

.icon-action {
  border: none;
  background-color: white;
  cursor: pointer;
}

.productPrice {
  color: var(--color-text-secondary, #32A9FF);
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  text-align: center;
}

.id-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-container {
  display: flex;
  align-items: center;
  padding-left: 10px;
}

.productType {
  text-align: center;
  align-items: center;
}

.productDate {
  text-align: center;
  align-items: center;
}

.column-action {
  display: flex;
  align-items: center;
  justify-content: end;
}

.f-18 {
  font-family: DB HeaventRounded;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  text-align: center;
}

.product-expand-column {
  display: flex;
}

.icon-outline-chevron-up:hover {
  cursor: pointer;
}

.icon-outline-chevron-down:hover {
  cursor: pointer;
}

.collapsableDiv {
  position: relative;
  width: 980px;
  height: 76px;
  min-height: 140px;
  transform-origin: top;
  background-color: #F9FAFB;
  border-bottom: 1px solid var(--color-stroke-divider, #E5E7EB);
  font-family: DB HeaventRounded;
  font-size: 24px;
  color: #6B7280;
}

.modal-text-body-content-bottom-title {
  font-family: DB HeaventRounded;
  font-size: 28px;
  font-weight: 500;
  line-height: 28px;
  text-align: center;
}

.modal-text-body-content-bottom {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-weight: 400;
  line-height: 24px;
  text-align: center;
  padding-top: 16px;
}

.cancel-button-stay {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-weight: 500;
  line-height: 24px;
  text-align: center;
}

.modal-button {
  width: 168px;
  height: 40px;
}
</style>
