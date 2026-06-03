<!-- eslint-disable vue/no-deprecated-slot-attribute -->
<template>
  <ssk-dynamic-table height="full" :columnsWidth="columnWidth" :id="idTableProductList">
    <template v-for="(col, index) in tableHeader" v-bind:key="`column-${index}`">
      <ssk-header-cell slot="headers" color="gray" :align="col.align">
        <ssk-text size="sm" color="background.600" fontWeight="medium">
          {{ col.label }}
        </ssk-text>
      </ssk-header-cell>
    </template>

    <!-- Loading skeleton: whole row (incl. stock cell) loads as one operation (AC3) -->
    <template v-if="productItemStore.isLoadingProduct">
      <template v-for="(_, sIndex) in skeletonRows" :key="`skeleton-${sIndex}`">
        <ssk-table-cell align="center" class="col-cell-expand">
          <ssk-skeleton skeletonShape="square" width="20px" height="20px" />
        </ssk-table-cell>
        <ssk-table-cell align="left">
          <div class="product-name-container">
            <ssk-skeleton skeletonShape="square" width="48px" height="48px" />
            <ssk-skeleton skeletonShape="capsule" width="180px" height="16px" />
          </div>
        </ssk-table-cell>
        <ssk-table-cell align="left">
          <ssk-skeleton skeletonShape="capsule" width="120px" height="16px" />
        </ssk-table-cell>
        <ssk-table-cell align="left">
          <ssk-skeleton skeletonShape="capsule" width="80px" height="16px" />
        </ssk-table-cell>
        <ssk-table-cell v-if="isAllowedViewStock" align="right">
          <ssk-skeleton skeletonShape="capsule" width="80px" height="16px" />
        </ssk-table-cell>
        <ssk-table-cell align="center" class="col-cell-product-type">
          <ssk-skeleton skeletonShape="circle" width="32px" height="32px" />
        </ssk-table-cell>
        <ssk-table-cell align="left">
          <ssk-skeleton skeletonShape="capsule" width="100px" height="16px" />
        </ssk-table-cell>
        <ssk-table-cell align="center">
          <ssk-skeleton skeletonShape="square" width="20px" height="20px" />
        </ssk-table-cell>
      </template>
    </template>

    <template v-else v-for="(item, index) in productItemStore.productItem" :key="item.id || index">
      <!-- expand  -->
      <ssk-table-cell align="center" class="col-cell-expand">
        <ssk-icon v-if="item.productVariantDetails.length" size="sm" @click="toggleExpandedRow(item.productCode)"
          :name="isExpanded(item.productCode) ? 'outline-chevron-up' : 'outline-chevron-down'"
          :class="isExpanded(item.productCode) ? 'icon-outline-chevron-up' : 'icon-outline-chevron-down'" />
      </ssk-table-cell>

      <!-- name -->
      <ssk-table-cell align="left">
        <div class="product-name-container">
          <section class="image-container product-name-image">
            <img :src="item.productImage[0]?.image_url
              ? mapFilePathToFullURL(item.productImage[0].image_url)
              : '/UploadImage.png'
              " alt="Product Image" class="fit-image" />
          </section>
          <section class="product-detail-container">
            <ssk-tooltip themeColor="gray.900" placement="top" hideCloseButton maxWidth="400px">
              <ssk-text color="gray.800">
                {{ truncateText(item.productName) }}
              </ssk-text>
              <div class="tooltip-content" slot="content">
                <ssk-text size="xs" color="white">
                  {{ item.productName }}
                </ssk-text>
              </div>
            </ssk-tooltip>
            <template v-if="item.productVariantDetails.length">
              <ssk-text size="xs" color="gray">
                {{ item.productVariantDetails.length }} {{ textProductTableList.ProductChoice }}
              </ssk-text>
            </template>
          </section>
        </div>
      </ssk-table-cell>

      <!-- sku -->
      <ssk-table-cell align="left">
        <ssk-text color="gray">
          {{ item.productCode }}
        </ssk-text>
      </ssk-table-cell>

      <!-- price -->
      <ssk-table-cell align="left">
        <ssk-text color="gray.800">
          <span style="color: #6b7280">฿</span>
          {{ getDisplayPrice(item) }}
        </ssk-text>
      </ssk-table-cell>

      <!-- stock -->
      <ssk-table-cell v-if="isAllowedViewStock" align="right">
        <!-- Load failure (physical only): "—" + retry, semantically distinct from 0 (AC4) -->
        <div v-if="isStockLoadError(item) && isPhysicalProduct(item)" class="stock-cell stock-cell-error">
          <ssk-text color="error.600" :aria-label="stockLoadFailedLabel">—</ssk-text>
          <button
            type="button"
            class="stock-retry-button"
            :aria-label="stockRetryLabel"
            @click.stop="onStockRetry"
          >
            <ssk-icon name="outline-arrow-path" size="sm" color="error.600" />
          </button>
        </div>

        <!-- Normal / zero / negative / no-location: activatable figure (AC1, AC5-7, AC11) -->
        <div
          v-else-if="isPhysicalProduct(item)"
          class="stock-cell stock-cell-figure"
          role="button"
          tabindex="0"
          :aria-label="stockViewBreakdownAria"
          @click.stop="onViewStockBreakdown(item)"
          @keydown="onStockKeydown($event, item)"
        >
          <div class="stock-figure-row">
            <ssk-text
              :color="isStockOversold(item) ? 'error.600' : 'gray.800'"
              :fontWeight="isStockOversold(item) ? 'medium' : 'regular'"
            >
              {{ getStockOnHandDisplay(item) }}
            </ssk-text>
            <ssk-icon
              v-if="isStockOversold(item)"
              name="solid-exclamation-triangle"
              size="sm"
              color="error.600"
              :aria-label="stockOversoldLabel"
            />
          </div>

          <ssk-text
            v-if="isStockNoLocation(item)"
            size="xs"
            color="warning.600"
          >
            {{ stockNoLocationLabel }}
          </ssk-text>

          <ssk-text
            v-else-if="isStockLow(item) && !isStockOversold(item)"
            size="xs"
            color="warning.600"
          >
            {{ stockLowLabel }}
          </ssk-text>
        </div>

        <!-- Digital / Service: stock not applicable — non-interactive, muted, distinct from 0 / error / no-location (AC1-3) -->
        <div v-else class="stock-cell stock-cell-not-applicable" :aria-label="stockNotApplicableLabel">
          <ssk-text color="gray.400">–</ssk-text>
        </div>
      </ssk-table-cell>

      <!-- product type -->
      <ssk-table-cell align="center" class="col-cell-product-type">
        <div class="product-type">
          <ssk-icon :name="productTypeMap[item.productType].icon" size="lg" color="gray" style="padding: 8px;" />
          <ssk-text color="gray" size="xs">{{ productTypeMap[item.productType].value }}</ssk-text>
        </div>
      </ssk-table-cell>

      <!-- latest update -->
      <ssk-table-cell align="left">
        <div class="latest-update-container">
          <ssk-text>{{ getUpdatedDate(item.productDate) }}</ssk-text>
          <ssk-text color="gray" size="xs">{{ getUpdatedTime(item.productDate) }}</ssk-text>
        </div>
      </ssk-table-cell>

      <!-- kebab -->
      <ssk-table-cell align="center" :style="trackMenu === item.id ? { zIndex: 200 } : {}">
        <div class="action-container">
          <section class="menu-icon-container" @click="setCurrentMenu(item.id)">
            <ssk-icon name="solid-ellipsis-vertical" color="gray, 900"></ssk-icon>
          </section>

          <section class="menu-content-container" v-if="trackMenu === item.id">
            <template v-for="menu, index in getMenuForProduct(item)" :key="menu.name">
              <template v-if="menu.isActive">
                <div class="menu" @click="selectMenuEditProduct(menu.action, item)">
                  <ssk-icon :name="menu.iconName" color="gray"></ssk-icon>
                  <ssk-text color="gray.800"> {{ menu.name }}</ssk-text>
                </div>
              </template>

              <template v-else>
                <ssk-tooltip themeColor="gray.900" :placement="index === 0 ? 'topright' : 'bottomright'"
                  hideCloseButton>
                  <div class="menu disabled-menu">
                    <ssk-icon :name="menu.iconName" color="gray.400"></ssk-icon>
                    <ssk-text color="gray.400"> {{ menu.name }}</ssk-text>
                  </div>
                  <div class="tooltip-content" slot="content">
                    <ssk-text size="xs" color="white">
                      {{ textProductTableList.tooltipNoPermission }}
                    </ssk-text>
                  </div>
                </ssk-tooltip>
              </template>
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
      <ssk-button :themeColor="themeColorMain" variant="outline" @click="handleNavigateToAddProduct"
        :disabled="!isAllowedCreate">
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

import { useToast } from '@/stores/Toast/ToastModule'
import { sentEventModalDeleteProduct, sentEventRedirectParent, sentEventToast } from '@/entity/event/publisher'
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
import { EVENT_TOPICS } from '@/entity/event/topics'
import { addEventIframeListener, removeEventIframeListener } from '@/entity/event/eventReceiver'
import type { Product, ProductType } from '@/entity/Type/Product/Product'
import { changeSSKTableStyle, calculateColumnWidths } from '@/utils/customStyleSSK/sskDynamicTable'
import { isPhysicalProduct } from '@/utils/productType'

const productItemStore = useProductList()
const storeIframe = useIframe()
const storePermission = usePermission()
const router = useRouter()
const toastStore = useToast()
const { themeColorMain } = useTheme()

const deletedProductName = ref('')
let productIdOnDelete = ref('')

const openedElementsIndex = ref<string[]>([])
const trackMenu = ref<string>('')

const isAllowedCreate = computed(() => {
  return storePermission.GET_PERMISSION(PermissionListEnum.CREATE)
})
const isAllowedUpdate = computed(() => {
  return storePermission.GET_PERMISSION(PermissionListEnum.UPDATE)
})
const isAllowedDelete = computed(() => {
  return storePermission.GET_PERMISSION(PermissionListEnum.DELETE)
})

const idTableProductList = "id-table-product-list"
const menuEditItem = ref<MenuEditItem[]>([])
type TableHeader = { label: string; align: 'left' | 'center' | 'right' }

const isAllowedViewStock = computed(() => {
  return !!storePermission.GET_PERMISSION(PermissionListEnum.VIEW_STOCK)
})

const stockColumnLabel = `${textProductTableList.StockColumnHeader.th} / ${textProductTableList.StockColumnHeader.en}`

// Column order: expand, name, sku, price, [stock], type, updated, kebab.
// The stock column (header + width + cell) is included only when VIEW_STOCK is granted,
// so without the permission the column is entirely absent (AC2) and the table stays aligned.
const columnWidth = computed(() => {
  const base = [68, 363, 200, 200, 99, 144, 68]
  if (isAllowedViewStock.value) {
    base.splice(4, 0, 140) // insert stock width after price
  }
  return calculateColumnWidths(base)
})

const tableHeader = computed<TableHeader[]>(() => {
  const headers: TableHeader[] = [
    { label: textProductTableList.EmptyString,           align: 'left' },
    { label: textProductTableList.ProductAndServiceName, align: 'left' },
    { label: textProductTableList.ProductCsku,           align: 'left' },
    { label: textProductTableList.ProductPrice,          align: 'left' },
    { label: textProductTableList.ProductType,           align: 'center' },
    { label: textProductTableList.ProductUpdatedAt,      align: 'left' },
    { label: textProductTableList.EmptyString,           align: 'left' },
  ]
  if (isAllowedViewStock.value) {
    headers.splice(4, 0, { label: stockColumnLabel, align: 'right' })
  }
  return headers
})

const emit = defineEmits<{
  (e: 'adjust-stock', product: Product): void
  (e: 'view-stock-breakdown', product: Product): void
}>()

const stockViewBreakdownAria = `${textProductTableList.StockViewBreakdownAria.th} / ${textProductTableList.StockViewBreakdownAria.en}`
const stockLoadFailedLabel = `${textProductTableList.StockLoadFailed.th} / ${textProductTableList.StockLoadFailed.en}`
const stockRetryLabel = `${textProductTableList.StockRetry.th} / ${textProductTableList.StockRetry.en}`
const stockLowLabel = `${textProductTableList.StockLowIndicator.th} / ${textProductTableList.StockLowIndicator.en}`
const stockOversoldLabel = `${textProductTableList.StockOversoldIndicator.th} / ${textProductTableList.StockOversoldIndicator.en}`
const stockNoLocationLabel = `${textProductTableList.StockNoLocation.th} / ${textProductTableList.StockNoLocation.en}`
const stockNotApplicableLabel = `${textProductTableList.StockNotApplicable.th} / ${textProductTableList.StockNotApplicable.en}`

// Skeleton placeholder rows shown while the list + stock load as one operation (AC3).
const SKELETON_ROW_COUNT = 5
const skeletonRows = Array.from({ length: SKELETON_ROW_COUNT })

function getStockOnHandDisplay(product: Product): string {
  const onHand = product.stock?.onHand ?? 0
  // formatNumberWithComma works on the digit groups; keep a leading "-" for negatives.
  const isNegative = onHand < 0
  const absStr = Math.abs(onHand).toString()
  const formatted = formatNumberWithComma(absStr)
  return isNegative ? `-${formatted}` : formatted
}

function isStockLoadError(product: Product): boolean {
  return product.stock?.loadError === true
}

function isStockNoLocation(product: Product): boolean {
  return !!product.stock && product.stock.hasLocation === false && !product.stock.loadError
}

function isStockLow(product: Product): boolean {
  const stock = product.stock
  if (!stock || stock.loadError || stock.threshold === null) return false
  return stock.onHand <= stock.threshold
}

function isStockOversold(product: Product): boolean {
  const stock = product.stock
  if (!stock || stock.loadError) return false
  return stock.onHand < 0
}

function onViewStockBreakdown(product: Product) {
  if (!isPhysicalProduct(product)) return
  if (isStockLoadError(product)) return
  emit('view-stock-breakdown', product)
}

function onStockKeydown(e: KeyboardEvent, product: Product) {
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
    e.preventDefault()
    onViewStockBreakdown(product)
  }
}

async function onStockRetry() {
  try {
    await productItemStore.stockRetry()
  } catch (e) {
    console.error('stock retry failed', e)
  }
}

enum ProductEditAction {
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  ADJUST_STOCK = 'ADJUST_STOCK'
}

type valueProductTypeMap = {
  icon: string,
  value: string
}

const productTypeMap: Record<ProductType, valueProductTypeMap> = {
  physical: {
    icon: "solid-shopping-bag",
    value: textProductTableList.productTypePhysical
  },
  digital: {
    icon: "solid-qr-code",
    value: textProductTableList.productTypeDigital
  },
  service: {
    icon: "solid-users",
    value: textProductTableList.productTypeService
  },
}

function isExpanded(productCode: string) {
  return openedElementsIndex.value.includes(productCode)
}

function toggleExpandedRow(productCode: string) {
  const indexOfProductCode = openedElementsIndex.value.indexOf(productCode)

  if (indexOfProductCode !== -1) {
    openedElementsIndex.value.splice(indexOfProductCode, 1)
  } else {
    openedElementsIndex.value.push(productCode)
  }
}

function getDisplayPrice(item: Product) {
  if (!item.productVariantDetails.length) {
    return formatNumberWithComma(
      convertNumberToString(Number(item.productPrice))
    )
  }

  return calculateMinMaxPrice(item.productVariantDetails)
}

function resetStore() {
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
}

function handleNavigateToAddProduct() {
  resetStore()

  const { appName } = storeIframe
  if (appName) {
    sentEventRedirectParent("pageAddProduct")
    return
  }

  router.push({ path: '/select-product-type', query: { ref_id: storeIframe.refId } })
}

function selectMenuEditProduct(type: MenuEditList, item: Product) {
  switch (type) {
    case ProductEditAction.EDIT:
      navigateToEditProduct(item.id)
      break

    case ProductEditAction.DELETE:
      openModalDeleteProduct(item.id, item.productName)
      break

    case ProductEditAction.ADJUST_STOCK:
      emit('adjust-stock', item)
      closeMenu()
      break
  }
}

function getMenuForProduct(item: Product): MenuEditItem[] {
  return menuEditItem.value.filter((menu) => {
    if (menu.action === 'ADJUST_STOCK') {
      return item.productType === 'physical'
    }
    return true
  })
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
    sentEventModalDeleteProduct(productID, productName)
    return
  }
  openModalDeleteProductPIS(productID, productName)
}

function openModalDeleteProductPIS(productID: string, productName: string) {
  setDeleteProductId(productID)
  setDeleteProductName(productName)
  openModalDelete()
}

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
    sentEventToast("list", toastMessage, isSuccess)
    return
  }

  productItemStore.SET_IS_OPEN_TOAST_DELETE_PRODUCT(true)
  closeToastDeleteProduct()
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

function handleProductRemoveReply(payload: any) {
  confirmModalDelete(payload.data.id)
}

onMounted(() => {
  changeSSKTableStyle({
    tableID: idTableProductList, styles: {
      "overflow-y": 'visible'
    }
  })
  addEventIframeListener(
    EVENT_TOPICS.PRODUCT_REMOVE_REPLY,
    handleProductRemoveReply
  )
  document.addEventListener('click', handleGlobalClick)
  document.addEventListener('keydown', handleGlobalKeydown)
})

onBeforeUnmount(() => {
  removeEventIframeListener(
    EVENT_TOPICS.PRODUCT_REMOVE_REPLY,
    handleProductRemoveReply
  )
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
      name: textProductTableList.AdjustStockMenuTitle,
      productId: '',
      iconName: 'outline-adjustments-vertical',
      action: 'ADJUST_STOCK',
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

ssk-header-cell {
  position: static; 
  --table-padding: 16px;
}

ssk-table-cell {
  z-index: 10;
  --table-padding: 16px;
}

.col-cell-expand {
  --table-padding: 16px 24px;
}

.col-cell-product-type {
  --table-padding: 8px 24px;
}

.product-name-container {
  display: flex;
  gap: 16px;
  align-items: center;
  width: 100%;
}

.product-detail-container {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.product-choice-text {
  font-size: 18px;
  color: #6b7280;
}

.image-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-name-image {
  flex-shrink: 0;
}

.product-type {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.latest-update-container {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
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
  cursor: pointer;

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
      padding: 8px 16px;
      min-height: 48px;

    }

    .disabled-menu {
      cursor: not-allowed;
    }
  }

  .menu-content-container :hover {
    background-color: #F9FAFB;
  }
}

.tooltip-content {
  padding: 4px;
  word-break: break-word;
  white-space: normal;
}

.stock-cell {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  min-height: 44px;
  justify-content: center;
}

.stock-cell-figure {
  cursor: pointer;
  border-radius: 6px;
  padding: 4px 6px;
}

.stock-cell-figure:hover {
  background-color: #f9fafb;
}

.stock-cell-figure:focus-visible {
  outline: 2px solid var(--color-primary-500, #2563eb);
  outline-offset: 2px;
}

.stock-figure-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.stock-cell-error {
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

.stock-cell-not-applicable {
  cursor: default;
}

.stock-retry-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 6px;
}

.stock-retry-button:hover {
  background-color: #fef2f2;
}

.stock-retry-button:focus-visible {
  outline: 2px solid var(--color-error-500, #ef4444);
  outline-offset: 2px;
}
</style>
