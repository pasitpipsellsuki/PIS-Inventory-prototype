<template>
  <div>
    <table>
      <thead>
        <tr id="table-row-header">
          <th class="column-header" v-for="(column, index) in headTable" :key="index">
            <input class="input-checkbox" v-if="index === 0" type="checkbox" @click="selectAll" v-model="allSelected" />
            <div v-else :class="{
              flex: true,
              'flex-justify-center':
                column === 'ประเภท'
            }">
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

              <div v-if="columnIndex === 'id'" class="id-container">
                <input type="checkbox" v-model="itemIds" @click="select" :value="data" />
              </div>
              <div v-if="columnIndex === 'productImage'" class="image-container">
                <img :src="data ? mapFilePathToFullURL(data) : '/UploadImage.png'" alt="Product Image"
                  class="fit-image" />
              </div>
              <div v-if="columnIndex === 'productName'" class="product-name-container">
                <div class="product-detail-container">
                  <div class="product-name">
                    {{ truncateText(data) }}
                  </div>
                  <div v-if="item.productVariantDetails.length" style="font-size: 18px; color: #6b7280">
                    {{ item.productVariantDetails.length }} {{ textProductTableList.ProductChoice }}
                  </div>
                </div>

                <div v-if="item.productVariantDetails.length" class="product-expand-column">
                  <ssk-icon class="icon-outline-chevron-down" name="outline-chevron-down" size="sm" v-if="
                    !openedElementsIndex.includes(item.productCode) &&
                    item.productVariantDetails.length
                  " @click="toggleExpandedRow(item.productCode)"></ssk-icon>
                  <ssk-icon class="icon-outline-chevron-up" name="outline-chevron-up" size="sm" v-if="
                    openedElementsIndex.includes(item.productCode) &&
                    item.productVariantDetails.length
                  " @click="toggleExpandedRow(item.productCode)"></ssk-icon>
                </div>
              </div>

              <div v-if="columnIndex === 'productCode'" class="product-code-column">
                <span>{{ data }}</span>
              </div>

              <div v-if="columnIndex === 'productPrice'" class="productPrice">
                <div v-if="!item.productVariantDetails.length">
                  <ssk-text color="background.900"><span style="color: #6b7280;">฿</span> {{
                    formatNumberWithComma(convertNumberToString(data))
                    }}</ssk-text>
                </div>
                <div v-if="item.productVariantDetails.length">
                  <ssk-text color="background.900"><span style="color: #6b7280;">฿</span> {{
                    calculateMinMaxPrice(item.productVariantDetails)
                    }}</ssk-text>
                </div>
              </div>

              <div v-if="columnIndex === 'productType'" class="productType">
                <ssk-icon v-if="data === ProductPhysicalType" style="margin-bottom: -12px" name="solid-shopping-bag"
                  Size="md"></ssk-icon>
                <ssk-icon v-if="data === ProductDigitalType" style="margin-bottom: -12px" name="solid-qr-code"
                  Size="md"></ssk-icon>
                <ssk-icon v-if="data === ProductServiceType" style="margin-bottom: -12px" name="solid-users"
                  Size="md"></ssk-icon>{{ data }}
              </div>
              <div v-if="columnIndex === 'productDate'" class="productDate">
                <div class="productDateText">
                  <div>{{ getUpdatedDate(data) }}</div>
                  <div class="f-18">{{ getUpdatedTime(data) }}</div>
                </div>
              </div>
              <div v-if="columnIndex === 'productAction'" id="table-data-action">
                <div class="action-container" v-if="isAllowedUpdate || isAllowedDelete">
                  <section class=" menu-icon-container" @click="setCurrentMenu(item.id)">
                    <ssk-icon name="solid-ellipsis-vertical" color="gray, 900"></ssk-icon>
                  </section>
                  <section class="menu-content-container" v-if="trackMenu === item.id">
                    <template v-for="obj in menuEditItem" :key="obj.name">
                      <div class="menu" v-if="obj.isActive"
                        @click="selectMenuEditProduct(obj.action, item.id, item.productName)">
                        <ssk-icon :name="obj.iconName" color="background.600"></ssk-icon>
                        <ssk-text color="background.900"> {{ obj.name }}</ssk-text>
                      </div>
                    </template>
                  </section>
                </div>
              </div>

              <div v-if="columnIndex === 'productVariantDetails'" style="display: none;"></div>
            </td>
          </tr>

          <tr v-show="openedElementsIndex.includes(item.productCode)" class="collapsableDiv"
            v-for="(itemInExpanderRow, index1) in item.productVariantDetails" :key="index1">
            <td v-for="(data, columnIndex) in item" :key="columnIndex" id="table-data"
              :class="getTableDataClass(columnIndex)">
              <div class="id-container" v-if="columnIndex === 'id'"></div>

              <div class="image-container" v-if="columnIndex === 'productImage'" style="padding-left: 10px">
                <IconVector450 style="margin-top: -25px; padding-right: 2px;" />
                <img :src="itemInExpanderRow.images[0]?.image_url
                  ? mapFilePathToFullURL(itemInExpanderRow.images[0].image_url)
                  : '/UploadImage.png'" alt="Product" class="fit-image" />
              </div>

              <div v-if="columnIndex === 'productName'" style="color: #1f2937">
                {{ itemInExpanderRow.name }}
              </div>

              <div v-if="columnIndex === 'productCode'" class="product-code-column">
                <span>{{ itemInExpanderRow.sku }}</span>
              </div>

              <div class="productPrice" v-if="columnIndex === 'productPrice'">
                <ssk-text color="background.900"><span style="color: #6b7280;">฿</span> {{
                  formatNumberWithComma(convertNumberToString(itemInExpanderRow.price))
                  }}</ssk-text>

              </div>
              <div class="productDate" v-if="columnIndex === 'productDate'"></div>

            </td>
          </tr>
        </template>
      </tbody>
    </table>

    <div v-if="!productItemStore.productItem.length" class="no-table-content">
      <div id="no-table-content-inner-box">
        <img src="/Search.svg" alt="search" />
        <p id="no-table-content-text">{{ textProductTableList.ProductEmptyStateTitle }}</p>
        <ssk-button :themeColor="theme.buttonSSK" variant="outline" @click="navigateToAddProduct"
          :disabled="!isAollowedCreate">
          <ssk-icon name="solid-plus-small"></ssk-icon>
          {{ textProductTableList.AddProductButton }}
        </ssk-button>
      </div>
    </div>

    <DeleteModal id="modal-delete" @close="closeModalDelete" @confirm="confirmModalDelete(productIdOnDelete)">
      <template #modal-body-content-bottom>
        <p class="modal-text-body-content-bottom-title">
          <span style="font-weight: 500">{{ textProductTableList.DeleteMenuEdit }}</span>
        </p>
        <p class="modal-text-body-content-bottom">
          {{ textProductTableList.Delete }} <span style="font-weight: 500">{{ deletedProductName }}</span> {{
            textProductTableList.YesOrNo }}
        </p>
      </template>
      <template #first-button>
        <div class="modal-button">
          <ssk-button class="cancel-button-stay" variant="outline" themeColor="gray" Size="md" fontWeight="medium"
            Width="full" @click="closeModalDelete">
            {{ textProductTableList.Cancel }}
          </ssk-button>
        </div>
      </template>

      <template #second-button>
        <div class="modal-button">
          <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" fontWeight="medium"
            Width="full" @click="confirmModalDelete(productIdOnDelete)">
            {{ textProductTableList.Delete }}
          </ssk-button>
        </div>
      </template>
    </DeleteModal>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, onBeforeUnmount, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useIframe } from '@/stores/Iframe/Iframe'
import { truncateText } from '@/plugins/filters/text'
import { getConvertDateAndTime, toBasicISOString } from '@/utils/convertValue'
import textProductTableList from '@/locales/product-table-list.json'
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'

import DeleteModal from '@/components/modals/DeleteModal.vue'

import type { MenuEditItem, MenuEditList } from '@/entity/Type/Product/ProductList'
import type { RouterQueryPath } from '@/entity/Type/queryString/RouterQuery'

import { generateRandomProductCodeString } from '@/utils/generateRandomProductCode'
import { validateEvent } from '@/utils/IFrameEvent/dataEventPayloadValidation'

const WHITE_LIST_URL = import.meta.env.VITE_APP_WHITE_LIST_URL
const whiteListArray = WHITE_LIST_URL.split(',')
import IconVector450 from '@/components/icons/IconVector450.vue'
import { useToast } from '@/stores/Toast/ToastModule'
import { sentEventToParentBrowser } from '@/utils/common'
import { usePermission } from '@/stores/roleAndPermission/PermissionModule'
import { computed } from 'vue'
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'
import { useTheme } from '@/stores/Iframe/theme'

const productItemStore = useProductList()
const storeIframe = useIframe()
const storePermission = usePermission()
const router = useRouter()
const toastStore = useToast()
const { theme } = useTheme()

const deletedProductName = ref('')

let productIdOnDelete = ref('')

const allSelected = ref(false)
const itemIds = ref([])
const openedElementsIndex: any = ref([])
const trackMenu = ref<string>("")


const isAollowedCreate = computed(() => {
  return storePermission.GET_PERMISSION(PermissionListEnum.CREATE)
})
const isAllowedUpdate = computed(() => {
  return storePermission.GET_PERMISSION(PermissionListEnum.UPDATE)
})
const isAllowedDelete = computed(() => {
  return storePermission.GET_PERMISSION(PermissionListEnum.DELETE)
})

const menuEditItem = ref<MenuEditItem[]>([])



const headTable = [
  textProductTableList.EmptyString,
  textProductTableList.EmptyString,
  textProductTableList.ProductAndServiceName,
  textProductTableList.ProductCsku,
  textProductTableList.ProductPrice,
  textProductTableList.ProductType,
  textProductTableList.ProductUpdatedAt,
  textProductTableList.EmptyString,
]

enum ProductEditAction {
  EDIT = 'EDIT',
  DELETE = 'DELETE'
}

const ProductPhysicalType = 'ผลิตภัณฑ์'
const ProductDigitalType = 'ดิจิทัล'
const ProductServiceType = 'บริการ'

function toggleExpandedRow(productCode: string) {
  const indexOfProductCode = openedElementsIndex.value.indexOf(productCode)

  if (indexOfProductCode !== -1) {
    openedElementsIndex.value.splice(indexOfProductCode, 1)
  } else {
    openedElementsIndex.value.push(productCode)
  }
}

function getTableDataClass(columnIndex: string) {
  return `table-${columnIndex}`
}

function navigateToAddProduct() {
  productItemStore.productItemById.productName = ''
  productItemStore.productItemById.productDescription = ''
  productItemStore.productItemById.productCode = generateRandomProductCodeString(16)
  productItemStore.productItemById.productImage = [
    {
      id_index: 0, id: "1", content: 'add-image-template', image_url: '',
      rawPath: ''
    }
  ]
  productItemStore.productItemById.productPrice = ''
  productItemStore.productItemById.productVariantOption = [
    { _id: '', variant: '', subVariant: [], isErr: false }
  ]
  productItemStore.productItemById.productVariantDetails = []

  const { appName, pageAddProduct } = storeIframe
  if (appName) {
    const url = new URL(pageAddProduct as string)
    const data = {
      topic: 'pis.product.redirect',
      sender: 'pis.product',
      payload: { origin: url.origin, path: url.pathname }
    }
    window.parent.postMessage(JSON.stringify(data), '*')
    return
  }

  router.push({ path: '/select-product-type', query: { ref_id: storeIframe.refId } })
}

function selectMenuEditProduct(type: MenuEditList, productID: string, productName: string) {
  switch (type) {
    case ProductEditAction.EDIT:
      navigateToEditProduct(productID)
      break

    case ProductEditAction.DELETE:
      openModalDeleteProduct(productID, productName)
      break
  }
}

function navigateToEditProduct(productID: string) {
  const route: RouterQueryPath = {
    name: 'edit-product',
    params: { id: productID },
    query: { ref_id: storeIframe.refId }
  }

  router.push(route)
}

function openModalDeleteProduct(productID: string, productName: string) {
  const otherPlatform = storeIframe.appName !== ''

  if (otherPlatform) {
    openModalDeleteProductOtherPlatform(productID, productName)
    return
  }
  openModalDeleteProductPIS(productID, productName)
}

function openModalDeleteProductOtherPlatform(id: string, productName: string) {
  window.parent.postMessage(
    JSON.stringify({
      topic: 'pis.product.list.remove',
      sender: 'pis.product',
      payload: {
        modal: {
          message: 'คุณต้องการลบสินค้าหรือไม่',
          icon: {
            name: 'warning',
            color: 'ssk-color-red'
          },
          data: { id, productName }
        }
      }
    }),
    '*'
  )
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
    if (jsonData.topic === 'sellercenter.product.list.remove.reply') {
      confirmModalDelete(jsonData.payload.data.id)
    }
  }
})

function setDeleteProductId(id: string) {
  productIdOnDelete.value = id
}

function setDeleteProductName(name: string) {
  deletedProductName.value = name
}

function openModalDelete() {
  const modalDelete1 = document.getElementById('modal-delete')
  const isShow = modalDelete1?.hasAttribute('show')
  if (modalDelete1 && !isShow) modalDelete1?.setAttribute('show', '')
}

function openToastDeleteProduct(isSuccess: boolean) {
  const otherPlatform = storeIframe.appName

  if (otherPlatform) {
    const toastMessage = toastStore.GET_TOAST_MESSAGE('deleteProduct', isSuccess)
    openToastOtherPlatform(toastMessage, isSuccess)
    return
  }

  productItemStore.SET_IS_OPEN_TOAST_DELETE_PRODUCT(true)
  closeToastDeleteProduct()
}

function openToastOtherPlatform(msg: string, isSuccess: boolean = true) {
  const topic = 'pis.product.remove'
  const sender = 'pis.product'
  const payload = {
    toast: {
      message: msg,
      type: isSuccess ? 'success' : 'error',
      icon: {
        style: 'round',
        color: isSuccess ? 'success' : 'danger',
        icon: 'solid-exclamation-circle'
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

async function confirmModalDelete(id: string) {
  try {
    await productItemStore.deleteProductById(id)
    openToastDeleteProduct(true)
  } catch (error) {
    console.error('error on delete product', error)
  } finally {
    refreshRemoteProductItemData()
    closeModalDelete()
  }
}

function closeModalDelete() {
  deletedProductName.value = ''

  const modalDelete1 = document.getElementById('modal-delete')
  modalDelete1?.removeAttribute('show')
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
    const offsetValue = productItemStore.productItemTotal - 11
    const params = {
      offset: offsetValue < 0 ? 0 : offsetValue,
      limit: 10,
      sortDir: productItemStore.productFilter.sortDir,
      sortBy: productItemStore.productFilter.sortBy,
      keyword: productItemStore.productFilter.keyword,
      type: productItemStore.productFilter.type,
      refId: storeIframe.refId
    }
    if (productItemStore.currentPage > 0) {
      productItemStore.currentPage -= 1
      if (productItemStore.currentPage == 0) {
        productItemStore.currentPage = 1
      }
    }
    productItemStore.SET_PRODUCT_FILTER(params)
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

function formatNumberWithComma(number: string): string {
  return number.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

function convertNumberToString(number: number): string {
  return Number.isInteger(number) ? number.toString() : number.toFixed(2)
}

function calculateMinMaxPrice(products: { price: number }[]): string {
  const numProducts = products.length

  if (numProducts === 0) return ''

  const prices: number[] = products.map((product) => product.price)
  const minPrice = Math.min(...prices)
  const maxPrice = Math.max(...prices)

  const formattedMinPrice = formatNumberWithComma(convertNumberToString(minPrice))
  const formattedMaxPrice = formatNumberWithComma(convertNumberToString(maxPrice))

  return numProducts === 1 || minPrice === maxPrice
    ? formattedMinPrice
    : `${formattedMinPrice} - ${formattedMaxPrice}`
}

function getUpdatedDate(dateISO: string): string {
  const basicDateISO = toBasicISOString(dateISO)
  const { date } = getConvertDateAndTime(basicDateISO)
  return date
}

function getUpdatedTime(dateISO: string): string {
  const basicDateISO = toBasicISOString(dateISO)
  const { time } = getConvertDateAndTime(basicDateISO)
  return time
}

// handle menu
function closeMenu() {
  trackMenu.value = ''
}

function setCurrentMenu(item: string) {
  const isAlreadyShowMenu = trackMenu.value.length > 0
  if (isAlreadyShowMenu) {
    closeMenu()
    return
  }

  trackMenu.value = item
}

function handleGlobalClick(e: MouseEvent) {
  const el = e.target as HTMLElement
  const clickedInsideMenu = el.closest('.menu-content-container')
  const clickedIcon = el.closest('.menu-icon-container')
  if (!clickedInsideMenu && !clickedIcon) {
    closeMenu()
  }
}

function handleGlobalKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    closeMenu()
  }
}



onMounted(() => {
  document.addEventListener('click', handleGlobalClick)
  document.addEventListener('keydown', handleGlobalKeydown)

})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleGlobalClick)
  document.removeEventListener('keydown', handleGlobalKeydown)
})

watchEffect(() => {
  menuEditItem.value = [
    { name: textProductTableList.EditMenuTitle, productId: '', iconName: 'outline-pencil-square', action: 'EDIT', isActive: !!isAllowedUpdate.value },
    { name: textProductTableList.DeleteMenuEdit, productId: '', iconName: 'outline-trash', action: 'DELETE', isActive: !!isAllowedDelete.value }
  ]
})
</script>

<style scoped>
@import '../../../assets/input.css';

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  height: 48px;
  color: var(--color-text-default, #1f2937);
  font-family: DB HeaventRounded;
  font-size: 20px;
  font-style: normal;
  font-weight: 500;
  line-height: 100%;
  border-bottom: 1px solid var(--color-stroke-divider, #e5e7eb);
  background-color: #f9fafb;
  text-align: start;
  padding: 0px 24px;
}

th:first-child {
  border-left: 1px solid var(--color-stroke-divider, #e5e7eb);
}

th:last-child {
  border-right: 1px solid var(--color-stroke-divider, #e5e7eb);
}

td {
  height: 80px;
  min-height: 80px;
  padding: 0px;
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
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  color: #1f2937;
}

#table-row-data {
  width: 100%;
  height: 76px;
  font-family: DB HeaventRounded;
  font-size: 24px;
  border-bottom: 1px solid var(--color-stroke-divider, #e5e7eb);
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
  color: var(--color-text-secondary, #6b7280);
  text-align: center;
}

#no-table-content-text {
  color: var(--color-text-secondary, #6b7280);
  text-align: center;
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
}

.product-code-column {
  color: #6B7280;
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
  align-items: center;
  justify-content: space-between;
  padding: 18px 14px;
  border-radius: var(--radius-rounded-8-px, 8px);
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  background: var(--color-bg-default, #fff);
  position: absolute;
  z-index: 1001;
  background: white;
  color: var(--color-text-default, #1f2937);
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

.product-name-container {
  padding: 0px 24px;
  display: flex;
  gap: 8px;
  align-items: center;
}

.product-detail-container {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
}

.product-name {
  color: #1F2937;
  white-space: pre;
}

.table-productCode {
  padding: 0px 24px;
}

.productPrice {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  padding: 0px 24px;
}

.id-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-container {
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.table-productType {
  display: flex;
  align-items: center;
  justify-content: center;

}

.productType {
  color: #6B7280;
  text-align: center;
  align-items: center;
}

.productDateText {
  color: #6B7280;
  margin-left: 20px;
  text-align: start;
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
  padding-right: 65px;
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
  background-color: #f9fafb;
  border-bottom: 1px solid var(--color-stroke-divider, #e5e7eb);
  font-family: DB HeaventRounded;
  font-size: 24px;
  color: #6b7280;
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



.action-container {
  position: relative;

  .menu-icon-container {
    padding: 0 24px;
  }

  .menu-content-container {
    position: absolute;
    top: 24px;
    right: 22px;
    z-index: 100;

    background-color: white;
    border-radius: 8px;
    padding: 4px 0;

    border: 1px solid #E5E7EB;
    box-shadow: 0px 0px 0px 0px #11182717, 0px 1px 2px 0px #11182712, 0px 3px 3px 0px #1118270D, 0px 7px 4px 0px #11182708, 0px 12px 5px 0px #11182703, 0px 19px 5px 0px #11182700;


    .menu {
      display: flex;
      align-items: center;
      cursor: pointer;
      gap: 8px;

      white-space: nowrap;
      padding: 12px 16px;
      min-height: 48px;
    }
  }
}
</style>
