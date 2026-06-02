<template>
  <div v-if="open" class="sac-overlay" role="dialog" aria-modal="true">
    <div class="sac-modal">
      <div class="sac-header">
        <div class="sac-title">{{ titleText }}</div>
        <span class="sac-subtitle">{{ bi(text.step_review) }}</span>
      </div>

      <div class="sac-body">
        <div class="sac-summary">
          <div class="sac-row">
            <span class="sac-row-label">{{ product.productName }}</span>
          </div>
          <div class="sac-row">
            <span class="sac-row-label">{{ bi(text.field_location) }}</span>
            <span class="sac-row-value">{{ location.name }}</span>
          </div>
          <div class="sac-row">
            <span class="sac-row-label">{{ bi(text.step_type) }}</span>
            <span class="sac-row-value">{{ actionLabel }}</span>
          </div>
          <div class="sac-row">
            <span class="sac-row-label">{{ bi(text.field_reason) }}</span>
            <span class="sac-row-value">{{ reasonText }}</span>
          </div>
          <div class="sac-row">
            <span class="sac-row-label">{{ bi(text.field_quantity) }}</span>
            <span class="sac-row-value">{{ quantitySummary }}</span>
          </div>
          <div v-if="payload.poNumber" class="sac-row">
            <span class="sac-row-label">{{ bi(text.field_po) }}</span>
            <span class="sac-row-value">{{ payload.poNumber }}</span>
          </div>
          <div v-if="payload.note" class="sac-row">
            <span class="sac-row-label">{{ bi(text.field_note) }}</span>
            <span class="sac-row-value">{{ payload.note }}</span>
          </div>
          <div v-if="payload.imageName" class="sac-row">
            <span class="sac-row-label">{{ bi(text.field_image) }}</span>
            <span class="sac-row-value">{{ payload.imageName }}</span>
          </div>
        </div>

        <div class="sac-impact">
          <div class="sac-impact-heading">{{ bi(text.stock_impact_heading) }}</div>

          <div class="sac-impact-row">
            <span class="sac-impact-label">{{ bi(text.pool_available) }}</span>
            <span class="sac-impact-values">
              <span class="sac-current">{{ currentAvailable.toLocaleString() }}</span>
              <span class="sac-arrow">→</span>
              <span class="sac-projected">{{ projectedAvailable.toLocaleString() }}</span>
            </span>
          </div>

          <div v-if="isRestore" class="sac-impact-row">
            <span class="sac-impact-label">{{ bi(text.pool_unavailable) }}</span>
            <span class="sac-impact-values">
              <span class="sac-current">{{ currentUnavailable.toLocaleString() }}</span>
              <span class="sac-arrow">→</span>
              <span class="sac-projected">{{ projectedUnavailable.toLocaleString() }}</span>
            </span>
          </div>

          <div class="sac-impact-row">
            <span class="sac-impact-label">{{ bi(text.pool_on_hand) }}</span>
            <span class="sac-impact-values">
              <span class="sac-current">{{ currentOnHand.toLocaleString() }}</span>
              <span class="sac-arrow">→</span>
              <span class="sac-projected">{{ projectedOnHand.toLocaleString() }}</span>
            </span>
          </div>
        </div>

        <div v-if="errorMessage" class="sac-error">
          <div class="sac-error-message">{{ errorMessage }}</div>
          <div class="sac-error-actions">
            <ssk-button
              variant="outline"
              color="black"
              themeColor="gray"
              size="sm"
              @click="onCancel"
            >
              {{ bi(text.button_cancel) }}
            </ssk-button>
            <ssk-button size="sm" @click="onRetry">
              {{ bi(text.button_retry) }}
            </ssk-button>
          </div>
        </div>
      </div>

      <div v-if="!errorMessage" class="sac-footer">
        <div class="sac-footer-left">
          <ssk-button
            variant="outline"
            color="black"
            themeColor="gray"
            size="sm"
            @click="onBack"
          >
            {{ bi(text.button_back) }}
          </ssk-button>
        </div>
        <div class="sac-footer-right">
          <ssk-button
            variant="outline"
            color="black"
            themeColor="gray"
            size="sm"
            @click="onCancel"
          >
            {{ bi(text.button_cancel) }}
          </ssk-button>
          <ssk-button size="sm" :disabled="submitting" @click="onConfirm">
            {{ submitting ? bi(text.button_submitting) : bi(text.button_confirm) }}
          </ssk-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '@/entity/Type/Product/Product'
import type { StockLocation } from '@/entity/Type/Product/StockLocation'
import type { AdjustmentReason } from '@/entity/Type/Product/StockAdjustment'
import text from '@/locales/stock-adjustment.json'

type BiEntry = { th: string; en: string }

function bi(entry: BiEntry): string {
  return `${entry.th} / ${entry.en}`
}

type ConfirmPayload = {
  locationId: string
  quantity: number
  reason: AdjustmentReason
  type: 'add' | 'decrease'
  poNumber?: string | null
  note?: string | null
  imageName?: string | null
}

const props = defineProps<{
  product: Product
  location: StockLocation
  payload: ConfirmPayload
  open: boolean
  submitting: boolean
  errorMessage?: string | null
}>()

const emit = defineEmits<{
  (e: 'confirm'): void
  (e: 'back'): void
  (e: 'cancel'): void
}>()

const isDecrease = computed(() => props.payload.type === 'decrease')
const isRestore = computed(() => props.payload.reason === 'restore_to_available')

const titleText = computed(() =>
  isDecrease.value ? bi(text.modal_title_decrease) : bi(text.modal_title_add)
)

const actionLabel = computed(() =>
  isDecrease.value ? bi(text.type_decrease) : bi(text.type_add)
)

const quantitySummary = computed(() => {
  const q = props.payload.quantity.toLocaleString()
  return isDecrease.value ? `−${q}` : `+${q}`
})

const reasonText = computed(() => {
  const key = `reason_${props.payload.reason}`
  const entry = (text as Record<string, BiEntry | undefined>)[key]
  return entry ? bi(entry) : props.payload.reason
})

const currentAvailable = computed(() => Number(props.location.available) || 0)
const currentUnavailable = computed(() => Number(props.location.unavailable) || 0)
const currentOnHand = computed(() => Number(props.location.quantity) || 0)

const projectedAvailable = computed(() =>
  isDecrease.value
    ? currentAvailable.value - props.payload.quantity
    : currentAvailable.value + props.payload.quantity
)

const projectedUnavailable = computed(() =>
  isRestore.value
    ? currentUnavailable.value - props.payload.quantity
    : currentUnavailable.value
)

const projectedOnHand = computed(() => {
  if (isDecrease.value) return currentOnHand.value - props.payload.quantity
  if (isRestore.value) return currentOnHand.value
  return currentOnHand.value + props.payload.quantity
})

function onConfirm() {
  if (props.submitting) return
  emit('confirm')
}

function onBack() {
  emit('back')
}

function onCancel() {
  emit('cancel')
}

function onRetry() {
  emit('confirm')
}
</script>

<style scoped>
.sac-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(17, 24, 39, 0.55);
}

.sac-modal {
  width: 560px;
  max-width: 92vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
  overflow: hidden;
}

.sac-header {
  padding: 20px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
}

.sac-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
}

.sac-subtitle {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  color: #6b7280;
}

.sac-body {
  padding: 20px 24px;
  overflow-y: auto;
  flex: 1;
}

.sac-summary {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.sac-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  font-size: 14px;
}

.sac-row-label {
  color: #6b7280;
}

.sac-row-value {
  color: #111827;
  font-weight: 500;
  text-align: right;
}

.sac-impact {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  background: #f9fafb;
}

.sac-impact-heading {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #6b7280;
  margin-bottom: 10px;
}

.sac-impact-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 14px;
}

.sac-impact-label {
  color: #374151;
}

.sac-impact-values {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.sac-current {
  color: #6b7280;
}

.sac-arrow {
  color: #9ca3af;
}

.sac-projected {
  color: #111827;
  font-weight: 600;
}

.sac-error {
  margin-top: 16px;
  padding: 12px 16px;
  border-radius: 8px;
  background: #fef2f2;
  border: 1px solid #fecaca;
}

.sac-error-message {
  font-size: 14px;
  color: #991b1b;
  margin-bottom: 12px;
}

.sac-error-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.sac-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
}

.sac-footer-left,
.sac-footer-right {
  display: flex;
  gap: 8px;
}
</style>
