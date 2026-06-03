<template>
  <section>
    <div>
      <CenterContainer>
        <div v-if="successMessage" class="stock-adjustment-success-banner">
          <ssk-text color="success.700">{{ successMessage }}</ssk-text>
        </div>
        <ProductTableHeader />
        <ProductTableFilter />
        <ProductTableContent @adjust-stock="onAdjustStock" @view-stock-breakdown="onViewStockBreakdown" />
        <ProductTablePagination />
        <AddProductToast :isOpenToast="storeAddProduct.isOpenToastAddProduct" />
        <EditProductToast :isOpenToast="storeProductOnEdit.isOpenToastEditProduct"
          :is-error="storeProductOnEdit.isToastEditProductError" />
        <DeleteProductToast :isOpenToast="storeProductList.isOpenToastDeleteProduct"
          :is-error="storeProductList.isToastErrorDeleteProduct" />

        <StockAdjustmentModal
          v-if="adjustProduct && isPhysicalProduct(adjustProduct)"
          :product="adjustProduct"
          :locations="adjustLocations"
          :open="adjustOpen"
          :initial-step="initialStep"
          :initial-state="initialState"
          @confirm="onWizardConfirm"
          @close="closeAdjust"
        />

        <StockAdjustmentConfirmModal
          v-if="adjustProduct && pendingPayload && confirmLocation"
          :product="adjustProduct"
          :location="confirmLocation"
          :payload="pendingPayload"
          :open="confirmOpen"
          :submitting="submitting"
          :error-message="submitError"
          @confirm="onConfirmSubmit"
          @back="onConfirmBack"
          @cancel="closeAdjust"
        />

        <StockBreakdownPanel />
      </CenterContainer>
    </div>
  </section>
</template>

<script setup lang="ts">
import CenterContainer from '../components/basecomponents/CenterContainer.vue'
import ProductTableHeader from '@/components/products/ProductList/ProductTableHeader.vue'
import ProductTableFilter from '@/components/products/ProductList/ProductTableFilter.vue'
import ProductTableContent from '@/components/products/ProductList/ProductTableContent.vue'
import ProductTablePagination from '@/components/products/ProductList/ProductTablePagination.vue'
import { useAddProduct } from '@/stores/AddProduct/AddProductModule'
import AddProductToast from '@/components/toast/AddProductToast.vue'
import DeleteProductToast from '@/components/toast/DeleteProductToast.vue'
import EditProductToast from '@/components/toast/editProductToast.vue'
import { useEditProduct } from '@/stores/EditProduct/EditProductModule'
import { useProductList } from '@/stores/ProductList/ProductListModule'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'
import { usePermission } from '@/stores/roleAndPermission/PermissionModule'
import StockAdjustmentModal from '@/components/stockAdjustment/StockAdjustmentModal.vue'
import StockAdjustmentConfirmModal from '@/components/stockAdjustment/StockAdjustmentConfirmModal.vue'
import { useStockAdjustment } from '@/stores/StockAdjustment/StockAdjustmentModule'
import StockBreakdownPanel from '@/components/stock/StockBreakdownPanel.vue'
import { useStockBreakdown } from '@/stores/StockBreakdown/StockBreakdownModule'
import type { Product } from '@/entity/Type/Product/Product'
import { isPhysicalProduct } from '@/utils/productType'
import type { StockLocation } from '@/entity/Type/Product/StockLocation'
import type { AdjustmentReason } from '@/entity/Type/Product/StockAdjustment'
import stockAdjustmentText from '@/locales/stock-adjustment.json'

const storeAddProduct = useAddProduct()
const storeProductOnEdit = useEditProduct()
const storeProductList = useProductList()
const storePermission = usePermission()
const storeStockAdjustment = useStockAdjustment()
const storeStockBreakdown = useStockBreakdown()

type PendingPayload = {
  locationId: string
  quantity: number
  reason: AdjustmentReason
  type: 'add' | 'decrease'
  poNumber: string | null
  note: string | null
  imageName: string | null
}

type WizardInitialState = {
  locationId?: string
  quantity?: string
  reason?: AdjustmentReason
  type?: 'add' | 'decrease'
  poNumber?: string
  note?: string
}

const adjustOpen = ref(false)
const confirmOpen = ref(false)
const adjustProduct = ref<Product | null>(null)
const adjustLocations = ref<StockLocation[]>([])
const pendingPayload = ref<PendingPayload | null>(null)
const submitting = ref(false)
const submitError = ref<string | null>(null)
const initialStep = ref<number | undefined>(undefined)
const initialState = ref<WizardInitialState | undefined>(undefined)
const successMessage = ref<string>('')

const confirmLocation = computed<StockLocation | null>(() => {
  if (!pendingPayload.value) return null
  return (
    adjustLocations.value.find((l) => l.id === pendingPayload.value!.locationId) ?? null
  )
})

function buildMockLocations(): StockLocation[] {
  const now = new Date().toISOString()
  return [
    {
      id: crypto.randomUUID(),
      name: 'หน้าร้าน',
      type: 'in_store',
      available: 50,
      unavailable: 5,
      reserve: 0,
      preorder: 0,
      quantity: 55,
      threshold: null,
      updatedAt: now
    },
    {
      id: crypto.randomUUID(),
      name: 'คลังกลาง',
      type: 'warehouse',
      available: 120,
      unavailable: 0,
      reserve: 10,
      preorder: 0,
      quantity: 130,
      threshold: null,
      updatedAt: now
    }
  ]
}

function resetAdjustState() {
  adjustProduct.value = null
  adjustLocations.value = []
  pendingPayload.value = null
  submitting.value = false
  submitError.value = null
  initialStep.value = undefined
  initialState.value = undefined
}

function onViewStockBreakdown(product: Product) {
  if (!isPhysicalProduct(product)) return
  storeStockBreakdown.openBreakdown(product)
}

function onAdjustStock(product: Product) {
  if (!isPhysicalProduct(product)) return
  adjustProduct.value = product
  adjustLocations.value = buildMockLocations()
  pendingPayload.value = null
  submitError.value = null
  submitting.value = false
  initialStep.value = undefined
  initialState.value = undefined
  successMessage.value = ''
  adjustOpen.value = true
  confirmOpen.value = false
}

function onWizardConfirm(payload: PendingPayload) {
  pendingPayload.value = payload
  submitError.value = null
  adjustOpen.value = false
  confirmOpen.value = true
}

function closeAdjust() {
  adjustOpen.value = false
  confirmOpen.value = false
  resetAdjustState()
}

async function onConfirmSubmit() {
  if (!pendingPayload.value || !adjustProduct.value) return
  submitting.value = true
  submitError.value = null
  const payload = pendingPayload.value
  const location = confirmLocation.value
  try {
    await storeStockAdjustment.submitAdjustment({
      productId: adjustProduct.value.id,
      locationId: payload.locationId,
      type: payload.type,
      reason: payload.reason,
      quantity: payload.quantity,
      poNumber: payload.poNumber,
      note: payload.note,
      imageName: payload.imageName
    })
    const currentAvailable = Number(location?.available) || 0
    const newBalance =
      payload.type === 'decrease'
        ? currentAvailable - payload.quantity
        : currentAvailable + payload.quantity
    const unit = adjustProduct.value.productUnit || ''
    const tpl =
      payload.type === 'decrease'
        ? stockAdjustmentText.toast_success_decrease_balance
        : stockAdjustmentText.toast_success_add_balance
    const th = tpl.th.replace('{n}', String(newBalance)).replace('{unit}', unit).trim()
    const en = tpl.en.replace('{n}', String(newBalance)).replace('{unit}', unit).trim()
    successMessage.value = `${th} / ${en}`
    adjustOpen.value = false
    confirmOpen.value = false
    resetAdjustState()
    setTimeout(() => {
      successMessage.value = ''
    }, 3000)
  } catch {
    submitError.value = `${stockAdjustmentText.error_save_general.th} / ${stockAdjustmentText.error_save_general.en}`
  } finally {
    submitting.value = false
  }
}

function onConfirmBack() {
  if (!pendingPayload.value) return
  initialStep.value = 4
  initialState.value = {
    locationId: pendingPayload.value.locationId,
    quantity: String(pendingPayload.value.quantity),
    reason: pendingPayload.value.reason,
    type: pendingPayload.value.type,
    poNumber: pendingPayload.value.poNumber ?? undefined,
    note: pendingPayload.value.note ?? undefined
  }
  confirmOpen.value = false
  adjustOpen.value = true
}

async function init() {
  try {
    await storePermission.checkPermission(PermissionListEnum.VIEW)
    await storeProductList.getProductItem(storeProductList.productFilter)

  } catch (e: any) {
    if (e.message !== 'canceled') {
      throw e
    }
  }
}

onMounted(() => {
  init()
})

onBeforeUnmount(() => {
  // Abort any in-flight breakdown fetch if the user navigates away mid-load.
  storeStockBreakdown.close()
})
</script>

<style scoped>
.stock-adjustment-success-banner {
  margin-bottom: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
}
</style>
