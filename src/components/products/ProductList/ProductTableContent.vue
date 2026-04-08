<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <ssk-dynamic-table height="100%" :columnsWidth="columnWidth">
    <template v-for="(col, index) in tableHeader" v-bind:key="`column-${index}`">
      <ssk-header-cell slot="headers" color="gray" align="left">
        <ssk-text size="sm" color="background.600">
          {{ col }}
        </ssk-text>
      </ssk-header-cell>
    </template>

    <template v-for="(item, index) in productItemStore.productItem" :key="item.id || index">
      <ssk-table-cell align="center">
        <div class="expand-cell">
          <ssk-icon v-if="
            item.productVariantDetails.length && !openedElementsIndex.includes(item.productCode)
          " class="icon-outline-chevron-down" name="outline-chevron-down" size="sm"
            @click="toggleExpandedRow(item.productCode)"></ssk-icon>
          <ssk-icon v-if="
            item.productVariantDetails.length && openedElementsIndex.includes(item.productCode)
          " class="icon-outline-chevron-up" name="outline-chevron-up" size="sm"
            @click="toggleExpandedRow(item.productCode)"></ssk-icon>
        </div>
      </ssk-table-cell>

      <!-- name -->
      <ssk-table-cell align="left">
        <div class="product-name-container">
          <div class="image-container product-name-image">
            <img :src="item.productImage[0]?.image_url
              ? mapFilePathToFullURL(item.productImage[0].image_url)
              : '/UploadImage.png'
              " alt="Product Image" class="fit-image" />
          </div>
          <div class="product-detail-container">
            <div class="product-name">
              {{ truncateText(item.productName) }}
            </div>
            <div v-if="item.productVariantDetails.length" class="product-choice-text">
              {{ item.productVariantDetails.length }} {{ textProductTableList.ProductChoice }}
            </div>
          </div>
        </div>
      </ssk-table-cell>

      <!-- sku -->
      <ssk-table-cell align="left">
        <div class="product-code-column">
          <span>{{ item.productCode }}</span>
        </div>
      </ssk-table-cell>

      <!-- price -->
      <ssk-table-cell align="left">
        <div class="productPrice">
          <div v-if="!item.productVariantDetails.length">
            <ssk-text color="background.900"><span style="color: #6b7280">฿</span>
              {{
                formatNumberWithComma(convertNumberToString(Number(item.productPrice)))
              }}</ssk-text>
          </div>
          <div v-else>
            <ssk-text color="background.900"><span style="color: #6b7280">฿</span>
              {{ calculateMinMaxPrice(item.productVariantDetails) }}</ssk-text>
          </div>
        </div>
      </ssk-table-cell>

      <!-- product type -->
      <ssk-table-cell align="center">
        <div class="productType">
          <ssk-icon v-if="item.productType === ProductPhysicalType" style="margin-bottom: -12px"
            name="solid-shopping-bag" Size="md"></ssk-icon>
          <ssk-icon v-if="item.productType === ProductDigitalType" style="margin-bottom: -12px" name="solid-qr-code"
            Size="md"></ssk-icon>
          <ssk-icon v-if="item.productType === ProductServiceType" style="margin-bottom: -12px" name="solid-users"
            Size="md"></ssk-icon>{{ item.productType }}
        </div>
      </ssk-table-cell>

      <!-- latest update -->
      <ssk-table-cell align="left">
        <div class="productDateText">
          <div>{{ getUpdatedDate(item.productDate) }}</div>
          <div class="f-18">{{ getUpdatedTime(item.productDate) }}</div>
        </div>
      </ssk-table-cell>

      <!-- kebab -->
      <ssk-table-cell align="right">
        <div v-if="isAllowedUpdate || isAllowedDelete" class="action-container">
          <section class="menu-icon-container" @click="setCurrentMenu(item.id)">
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
      </ssk-table-cell>

      <!-- Table Expand -->
      <ProductTableExpand v-if="openedElementsIndex.includes(item.productCode)"
        :productVariantDetails="item.productVariantDetails" :rowKey="item.id" :column-width="columnWidth" />
    </template>
  </ssk-dynamic-table>

  <div v-if="!productItemStore.productItem.length" class="no-table-content">
    <div id="no-table-content-inner-box">
      <img src="/Search.svg" alt="search" />
      <p id="no-table-content-text">{{ textProductTableList.ProductEmptyStateTitle }}</p>
      <ssk-button :themeColor="theme.button.sskTheme" variant="outline" @click="navigateToAddProduct"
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
        {{ textProductTableList.Delete }}
        <span style="font-weight: 500">{{ deletedProductName }}</span>
        {{ textProductTableList.YesOrNo }}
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
        <ssk-button class="cancel-button" variant="solid" themeColor="error" Size="md" fontWeight="medium" Width="full"
          @click="confirmModalDelete(productIdOnDelete)">
          {{ textProductTableList.Delete }}
        </ssk-button>
      </div>
    </template>
  </DeleteModal>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted, onBeforeUnmount, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { useIframe } from '@/stores/Iframe/Iframe'
import { truncateText } from '@/plugins/filters/text'
import textProductTableList from '@/locales/product-table-list.json'
import { mapFilePathToFullURL } from '@/utils/mappedFilePath'

import DeleteModal from '@/components/modals/DeleteModal.vue'
import ProductTableExpand from '@/components/products/ProductList/ProductTableExpand.vue'

import type { MenuEditItem, MenuEditList } from '@/entity/Type/Product/ProductList'
import type { RouterQueryPath } from '@/entity/Type/queryString/RouterQuery'

import { generateRandomProductCodeString } from '@/utils/generateRandomProductCode'
import { validateEvent } from '@/utils/IFrameEvent/dataEventPayloadValidation'

const WHITE_LIST_URL = import.meta.env.VITE_APP_WHITE_LIST_URL
const whiteListArray = WHITE_LIST_URL.split(',')
import { useToast } from '@/stores/Toast/ToastModule'
import { sentEventToParentBrowser } from '@/utils/common'
import {
  calculateMinMaxPrice,
  convertNumberToString,
  formatNumberWithComma,
  getUpdatedDate,
  getUpdatedTime
} from '@/utils/productTable'
import { usePermission } from '@/stores/roleAndPermission/PermissionModule'
import { computed } from 'vue'
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'
import { useTheme } from '@/composable/theme'

const productItemStore = useProductList()
const storeIframe = useIframe()
const storePermission = usePermission()
const router = useRouter()
const toastStore = useToast()
const theme = useTheme()

const deletedProductName = ref('')

let productIdOnDelete = ref('')

const openedElementsIndex: any = ref([])
const trackMenu = ref<string>('')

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

const columnMinWidth = [68, 365, 200, 200, 99, 144, 68]
const smallestColumnWidth = Math.min(...columnMinWidth)
const columnWidth = columnMinWidth.map((width) => {
  const ratio = Number((width / smallestColumnWidth).toFixed(3))
  return `minmax(${width}px, ${ratio}fr)`
})
const tableHeader = [
  textProductTableList.EmptyString,
  textProductTableList.ProductAndServiceName,
  textProductTableList.ProductCsku,
  textProductTableList.ProductPrice,
  textProductTableList.ProductType,
  textProductTableList.ProductUpdatedAt,
  textProductTableList.EmptyString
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

function navigateToAddProduct() {
  productItemStore.productItemById.productName = ''
  productItemStore.productItemById.productDescription = ''
  productItemStore.productItemById.productCode = generateRandomProductCodeString(16)
  productItemStore.productItemById.productImage = [
    {
      id_index: 0,
      id: '1',
      content: 'add-image-template',
      image_url: '',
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
    {
      name: textProductTableList.EditMenuTitle,
      productId: '',
      iconName: 'outline-pencil-square',
      action: 'EDIT',
      isActive: !!isAllowedUpdate.value
    },
    {
      name: textProductTableList.DeleteMenuEdit,
      productId: '',
      iconName: 'outline-trash',
      action: 'DELETE',
      isActive: !!isAllowedDelete.value
    }
  ]
})
</script>

<style scoped>
@import '../../../assets/input.css';

.fit-image {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-stroke-default, #e5e7eb);
  color: #1f2937;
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
  color: #6b7280;
  display: flex;
}

.product-name-container {
  display: flex;
  gap: 8px;
  align-items: center;
  width: 100%;
}

.product-detail-container {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
}

.product-choice-text {
  font-size: 18px;
  color: #6b7280;
}

.product-name {
  color: #1f2937;
  white-space: pre;
}

.productPrice {
  font-family: DB HeaventRounded;
  font-size: 24px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  padding: 0px 24px;
}

.expand-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.image-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-name-image {
  flex-shrink: 0;
}

.productType {
  color: #6b7280;
  text-align: center;
  display: flex;
  align-items: center;
  gap: 4px;
}

.productDateText {
  color: #6b7280;
  margin-left: 20px;
  text-align: start;
  align-items: center;
}

.f-18 {
  font-family: DB HeaventRounded;
  font-size: 18px;
  font-style: normal;
  font-weight: 400;
  line-height: 100%;
  padding-right: 65px;
}

.icon-outline-chevron-up:hover {
  cursor: pointer;
}

.icon-outline-chevron-down:hover {
  cursor: pointer;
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

    border: 1px solid #e5e7eb;
    box-shadow:
      0px 0px 0px 0px #11182717,
      0px 1px 2px 0px #11182712,
      0px 3px 3px 0px #1118270d,
      0px 7px 4px 0px #11182708,
      0px 12px 5px 0px #11182703,
      0px 19px 5px 0px #11182700;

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
