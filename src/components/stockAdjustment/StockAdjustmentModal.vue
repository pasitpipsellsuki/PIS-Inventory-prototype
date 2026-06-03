<template>
  <div v-if="open && isPhysicalProduct(product)" class="sa-overlay" role="dialog" aria-modal="true">
    <div class="sa-modal">
      <div class="sa-header">
        <div class="sa-title">{{ titleText }}</div>
        <span class="sa-product-name">{{ product.productName }}</span>
      </div>

      <div class="sa-stepper">
        <div
          v-for="(s, idx) in stepDefs"
          :key="s.key"
          class="sa-stepper-item"
          :class="{ 'is-active': step === s.key, 'is-done': step > s.key }"
        >
          <span class="sa-stepper-bullet">{{ idx + 1 }}</span>
          <span class="sa-stepper-label">{{ s.title }}</span>
        </div>
      </div>

      <div class="sa-body">
        <section v-if="step === 1" class="sa-step">
          <h3 class="sa-step-heading">{{ bi(text.step_overview) }}</h3>
          <div class="sa-summary-grid">
            <div class="sa-summary-cell">
              <div class="sa-summary-label">{{ bi(text.pool_available) }}</div>
              <div class="sa-summary-value">{{ totals.available.toLocaleString() }}</div>
            </div>
            <div class="sa-summary-cell">
              <div class="sa-summary-label">{{ bi(text.pool_unavailable) }}</div>
              <div class="sa-summary-value">{{ totals.unavailable.toLocaleString() }}</div>
            </div>
            <div class="sa-summary-cell">
              <div class="sa-summary-label">{{ bi(text.pool_reserve) }}</div>
              <div class="sa-summary-value">{{ totals.reserve.toLocaleString() }}</div>
            </div>
            <div class="sa-summary-cell">
              <div class="sa-summary-label">{{ bi(text.pool_preorder) }}</div>
              <div class="sa-summary-value">{{ totals.preorder.toLocaleString() }}</div>
            </div>
            <div class="sa-summary-cell is-emphasis">
              <div class="sa-summary-label">{{ bi(text.pool_on_hand) }}</div>
              <div class="sa-summary-value">{{ totals.quantity.toLocaleString() }}</div>
            </div>
          </div>
        </section>

        <section v-else-if="step === 2" class="sa-step">
          <h3 class="sa-step-heading">{{ bi(text.step_type) }}</h3>
          <div class="sa-type-grid">
            <button
              type="button"
              class="sa-type-card is-add"
              :class="{ 'is-selected': adjustType === 'add' }"
              @click="pickType('add')"
            >
              <span class="sa-type-title">{{ bi(text.type_add) }}</span>
            </button>
            <button
              type="button"
              class="sa-type-card is-decrease"
              :class="{ 'is-selected': adjustType === 'decrease' }"
              @click="pickType('decrease')"
            >
              <span class="sa-type-title">{{ bi(text.type_decrease) }}</span>
            </button>
          </div>
        </section>

        <section v-else-if="step === 3" class="sa-step">
          <h3 class="sa-step-heading">{{ bi(text.step_location) }}</h3>
          <div v-if="!inStoreLocations.length" class="sa-alert">
            {{ bi(text.validation_no_location_configured) }}
          </div>
          <div v-else class="sa-location-list">
            <label
              v-for="loc in inStoreLocations"
              :key="loc.id"
              class="sa-location-row"
              :class="{ 'is-selected': selectedLocationId === loc.id }"
            >
              <input
                type="radio"
                name="sa-location"
                :value="loc.id"
                :checked="selectedLocationId === loc.id"
                @change="selectedLocationId = loc.id"
              />
              <span class="sa-location-name">{{ loc.name }}</span>
              <span class="sa-location-meta">
                <span class="sa-location-meta-label">{{ bi(text.pool_available) }}</span>
                <span class="sa-location-meta-value">{{ loc.available.toLocaleString() }}</span>
              </span>
            </label>
          </div>
        </section>

        <section v-else-if="step === 4" class="sa-step">
          <h3 class="sa-step-heading">{{ bi(text.step_entry) }}</h3>

          <div class="sa-field">
            <label class="sa-field-label">{{ bi(text.field_quantity) }}</label>
            <ssk-input
              size="md"
              type="text"
              inputmode="numeric"
              :value="quantity"
              @input="onQuantityInput"
              :helpertext="quantityError ? quantityError : ''"
              :error="quantityError ? true : false"
            ></ssk-input>
            <div v-if="quantityError" class="sa-field-error">{{ quantityError }}</div>
          </div>

          <div class="sa-field">
            <label class="sa-field-label">{{ bi(text.field_reason) }}</label>
            <select v-model="reason" class="sa-select">
              <option value="" disabled>—</option>
              <option v-for="r in reasonOptions" :key="r.value" :value="r.value">
                {{ reasonLabel(r.labelKey) }}
              </option>
            </select>
            <div v-if="reasonError" class="sa-field-error">{{ reasonError }}</div>
          </div>

          <div class="sa-field">
            <label class="sa-field-label">
              {{ bi(text.field_po) }}
              <span class="sa-field-optional">({{ bi(text.field_optional) }})</span>
            </label>
            <ssk-input
              size="md"
              type="text"
              maxlength="64"
              :value="poNumber"
              @input="onPoInput"
            ></ssk-input>
          </div>

          <div class="sa-field">
            <label class="sa-field-label">
              {{ bi(text.field_note) }}
              <span class="sa-field-optional">({{ bi(text.field_optional) }})</span>
            </label>
            <textarea
              v-model="note"
              class="sa-textarea"
              maxlength="500"
              rows="3"
            ></textarea>
          </div>

          <div class="sa-field">
            <label class="sa-field-label">
              {{ bi(text.field_image) }}
              <span class="sa-field-optional">({{ bi(text.field_optional) }})</span>
            </label>
            <input
              type="file"
              accept=".jpg,.jpeg,.png,image/jpeg,image/png"
              @change="onImageChange"
            />
            <div v-if="imageFile" class="sa-image-selected">
              <span class="sa-image-name">{{ imageFile.name }}</span>
              <button type="button" class="sa-image-remove" @click="removeImage">
                {{ bi(text.button_cancel) }}
              </button>
            </div>
            <div v-if="imageError" class="sa-field-error">{{ imageError }}</div>
          </div>
        </section>
      </div>

      <div class="sa-footer">
        <div class="sa-footer-left">
          <ssk-button
            v-if="canShowBack"
            variant="outline"
            color="black"
            themeColor="gray"
            size="sm"
            @click="goBack"
          >
            {{ bi(text.button_back) }}
          </ssk-button>
        </div>
        <div class="sa-footer-right">
          <ssk-button
            variant="outline"
            color="black"
            themeColor="gray"
            size="sm"
            @click="onCancel"
          >
            {{ bi(text.button_cancel) }}
          </ssk-button>
          <ssk-button
            v-if="step === 1"
            size="sm"
            @click="goNextFromOverview"
          >
            {{ bi(text.button_next) }}
          </ssk-button>
          <ssk-button
            v-else-if="step === 3"
            size="sm"
            :disabled="!canAdvanceLocation"
            @click="goNextFromLocation"
          >
            {{ bi(text.button_next) }}
          </ssk-button>
          <ssk-button
            v-else-if="step === 4"
            size="sm"
            @click="onConfirm"
          >
            {{ bi(text.button_next_review) }}
          </ssk-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { Product } from '@/entity/Type/Product/Product'
import type { StockLocation } from '@/entity/Type/Product/StockLocation'
import {
  ADJUSTMENT_REASONS_ADD,
  ADJUSTMENT_REASONS_DECREASE,
  type AdjustmentReason
} from '@/entity/Type/Product/StockAdjustment'
import text from '@/locales/stock-adjustment.json'
import { isPhysicalProduct } from '@/utils/productType'

type BiEntry = { th: string; en: string }

function bi(entry: BiEntry): string {
  return `${entry.th} / ${entry.en}`
}

type InitialState = {
  locationId?: string
  quantity?: string
  reason?: AdjustmentReason
  type?: 'add' | 'decrease'
  poNumber?: string
  note?: string
}

const props = withDefaults(
  defineProps<{
    product: Product
    locations: StockLocation[]
    open: boolean
    mockFailure?: boolean
    initialStep?: number
    initialState?: InitialState
    inStore?: boolean
  }>(),
  {
    mockFailure: false,
    initialStep: 1,
    initialState: () => ({}),
    inStore: false
  }
)

const emit = defineEmits<{
  (
    e: 'confirm',
    payload: {
      locationId: string
      quantity: number
      reason: AdjustmentReason
      type: 'add' | 'decrease'
      poNumber: string | null
      note: string | null
      imageName: string | null
    }
  ): void
  (e: 'close'): void
}>()

const step = ref<number>(props.initialStep ?? 1)
const adjustType = ref<'add' | 'decrease' | ''>('')
const selectedLocationId = ref<string>(props.initialState?.locationId ?? '')
const quantity = ref<string>(props.initialState?.quantity ?? '')
const reason = ref<AdjustmentReason | ''>(props.initialState?.reason ?? '')
const poNumber = ref<string>(props.initialState?.poNumber ?? '')
const note = ref<string>(props.initialState?.note ?? '')
const imageFile = ref<File | null>(null)
const quantityError = ref<string>('')
const reasonError = ref<string>('')
const imageError = ref<string>('')

const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png']

const reasonOptions = computed(() =>
  adjustType.value === 'decrease' ? ADJUSTMENT_REASONS_DECREASE : ADJUSTMENT_REASONS_ADD
)

const titleText = computed(() =>
  adjustType.value === 'decrease' ? bi(text.modal_title_decrease) : bi(text.modal_title_add)
)

// In-store mode skips the Location step, so the stepper hides it.
const stepDefs = computed(() => {
  const base = [
    { key: 1, title: bi(text.step_overview) },
    { key: 2, title: bi(text.step_type) }
  ]
  if (!props.inStore) {
    base.push({ key: 3, title: bi(text.step_location) })
  }
  base.push({ key: 4, title: bi(text.step_entry) })
  return base
})

const inStoreLocations = computed(() =>
  props.locations.filter((l) => l.type === 'in_store')
)

const totals = computed(() => {
  return props.locations.reduce(
    (acc, l) => ({
      available: acc.available + (Number(l.available) || 0),
      unavailable: acc.unavailable + (Number(l.unavailable) || 0),
      reserve: acc.reserve + (Number(l.reserve) || 0),
      preorder: acc.preorder + (Number(l.preorder) || 0),
      quantity: acc.quantity + (Number(l.quantity) || 0)
    }),
    { available: 0, unavailable: 0, reserve: 0, preorder: 0, quantity: 0 }
  )
})

const selectedLocation = computed<StockLocation | null>(
  () => props.locations.find((l) => l.id === selectedLocationId.value) ?? null
)

const canShowBack = computed(() => step.value > 1)
const canAdvanceLocation = computed(
  () => !!selectedLocationId.value && inStoreLocations.value.length > 0
)

const isDecreaseReason = computed(() =>
  ADJUSTMENT_REASONS_DECREASE.some((r) => r.value === reason.value)
)

function reasonLabel(key: string): string {
  const entry = (text as Record<string, BiEntry | undefined>)[key]
  return entry ? bi(entry) : key
}

function pickType(t: 'add' | 'decrease') {
  adjustType.value = t
  reason.value = ''
  reasonError.value = ''
  // In-store mode skips Location: go straight to Entry.
  step.value = props.inStore ? 4 : 3
}

function goNextFromOverview() {
  step.value = 2
}

function goNextFromLocation() {
  if (!canAdvanceLocation.value) return
  step.value = 4
}

function goBack() {
  if (step.value === 4) {
    // In-store mode has no Location step, so Back returns to Type.
    step.value = props.inStore ? 2 : 3
  } else if (step.value === 3) {
    step.value = 2
  } else if (step.value === 2) {
    step.value = 1
  }
  quantityError.value = ''
  reasonError.value = ''
}

function onCancel() {
  emit('close')
}

function onQuantityInput(e: Event) {
  const target = e.target as HTMLInputElement | null
  quantity.value = target?.value ?? ''
  if (quantityError.value) quantityError.value = ''
}

function onPoInput(e: Event) {
  const target = e.target as HTMLInputElement | null
  poNumber.value = target?.value ?? ''
}

function onImageChange(e: Event) {
  const target = e.target as HTMLInputElement | null
  const file = target?.files?.[0] ?? null
  imageError.value = ''
  if (!file) {
    imageFile.value = null
    return
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    imageError.value = bi(text.validation_image_type)
    imageFile.value = null
    if (target) target.value = ''
    return
  }
  if (file.size > MAX_IMAGE_BYTES) {
    imageError.value = bi(text.validation_image_size)
    imageFile.value = null
    if (target) target.value = ''
    return
  }
  imageFile.value = file
}

function removeImage() {
  imageFile.value = null
  imageError.value = ''
}

function validateQuantity(): { ok: boolean; value?: number } {
  const raw = quantity.value.trim()
  if (raw === '') {
    quantityError.value = bi(text.validation_quantity_required)
    return { ok: false }
  }
  if (!/^\d+$/.test(raw)) {
    quantityError.value = bi(text.validation_quantity_whole_number)
    return { ok: false }
  }
  const n = parseInt(raw, 10)
  if (n < 1) {
    quantityError.value = bi(text.validation_quantity_min_one)
    return { ok: false }
  }
  if (n > 999999) {
    quantityError.value = bi(text.validation_quantity_max_999999)
    return { ok: false }
  }
  if (reason.value === 'restore_to_available' && selectedLocation.value) {
    const unav = Number(selectedLocation.value.unavailable) || 0
    if (n > unav) {
      const th = text.validation_quantity_exceeds_unavailable.th.replace('{n}', String(unav))
      const en = text.validation_quantity_exceeds_unavailable.en.replace('{n}', String(unav))
      quantityError.value = `${th} / ${en}`
      return { ok: false }
    }
  }
  if (isDecreaseReason.value && selectedLocation.value) {
    const avail = Number(selectedLocation.value.available) || 0
    if (n > avail) {
      const th = text.validation_quantity_exceeds_available.th.replace('{n}', String(avail))
      const en = text.validation_quantity_exceeds_available.en.replace('{n}', String(avail))
      quantityError.value = `${th} / ${en}`
      return { ok: false }
    }
  }
  quantityError.value = ''
  return { ok: true, value: n }
}

function onConfirm() {
  reasonError.value = reason.value ? '' : bi(text.validation_reason_required)
  const qRes = validateQuantity()
  if (!qRes.ok || !reason.value || !selectedLocationId.value || !adjustType.value) return
  emit('confirm', {
    locationId: selectedLocationId.value,
    quantity: qRes.value as number,
    reason: reason.value as AdjustmentReason,
    type: adjustType.value,
    poNumber: poNumber.value.trim() || null,
    note: note.value.trim() || null,
    imageName: imageFile.value?.name || null
  })
}

function applyInitial() {
  step.value = props.initialStep ?? 1
  adjustType.value = props.initialState?.type ?? ''
  selectedLocationId.value = props.initialState?.locationId ?? ''
  quantity.value = props.initialState?.quantity ?? ''
  reason.value = props.initialState?.reason ?? ''
  poNumber.value = props.initialState?.poNumber ?? ''
  note.value = props.initialState?.note ?? ''
  // Image File cannot be serialized round-trip; preserve text fields only and clear image.
  imageFile.value = null
  quantityError.value = ''
  reasonError.value = ''
  imageError.value = ''
  // In-store mode: auto-select first in_store location and skip Location step.
  if (props.inStore && !selectedLocationId.value) {
    const firstInStore = props.locations.find((l) => l.type === 'in_store')
    if (firstInStore) selectedLocationId.value = firstInStore.id
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) applyInitial()
  }
)

onMounted(() => {
  applyInitial()
})
</script>

<style scoped>
.sa-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(17, 24, 39, 0.55);
}

.sa-modal {
  width: 640px;
  max-width: 92vw;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
  overflow: hidden;
}

.sa-header {
  padding: 20px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
}

.sa-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
}

.sa-product-name {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  color: #6b7280;
}

.sa-stepper {
  display: flex;
  gap: 8px;
  padding: 16px 24px;
  border-bottom: 1px solid #f3f4f6;
  background: #f9fafb;
}

.sa-stepper-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #6b7280;
}

.sa-stepper-bullet {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #e5e7eb;
  color: #6b7280;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 12px;
}

.sa-stepper-item.is-active .sa-stepper-bullet {
  background: #2563eb;
  color: #fff;
}

.sa-stepper-item.is-active .sa-stepper-label {
  color: #111827;
  font-weight: 600;
}

.sa-stepper-item.is-done .sa-stepper-bullet {
  background: #10b981;
  color: #fff;
}

.sa-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

.sa-step-heading {
  margin: 0 0 16px;
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.sa-summary-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}

.sa-summary-cell {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  background: #fff;
}

.sa-summary-cell.is-emphasis {
  background: #f3f4f6;
}

.sa-summary-label {
  font-size: 12px;
  color: #6b7280;
}

.sa-summary-value {
  margin-top: 6px;
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}

.sa-type-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.sa-type-card {
  appearance: none;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  transition: border-color 0.15s, background-color 0.15s;
  font-family: inherit;
}

.sa-type-card.is-add:hover,
.sa-type-card.is-add.is-selected {
  border-color: #10b981;
  background: #ecfdf5;
}

.sa-type-card.is-decrease:hover,
.sa-type-card.is-decrease.is-selected {
  border-color: #ef4444;
  background: #fef2f2;
}

.sa-type-title {
  font-size: 18px;
  font-weight: 600;
  color: #111827;
}

.sa-location-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sa-location-row {
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px 16px;
  cursor: pointer;
}

.sa-location-row.is-selected {
  border-color: #2563eb;
  background: #eff6ff;
}

.sa-location-name {
  flex: 1;
  font-weight: 500;
  color: #111827;
}

.sa-location-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
}

.sa-location-meta-label {
  font-size: 11px;
  color: #6b7280;
}

.sa-location-meta-value {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}

.sa-alert {
  padding: 12px 16px;
  border-radius: 8px;
  background: #fffbeb;
  border: 1px solid #fde68a;
  color: #92400e;
  font-size: 14px;
}

.sa-field {
  margin-bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sa-field-label {
  font-size: 13px;
  font-weight: 500;
  color: #374151;
}

.sa-field-optional {
  font-weight: 400;
  color: #9ca3af;
}

.sa-field-error {
  font-size: 12px;
  color: #dc2626;
}

.sa-select {
  appearance: none;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 14px;
  color: #111827;
  background: #fff;
  font-family: inherit;
}

.sa-select:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.sa-textarea {
  border: 1px solid #d1d5db;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 14px;
  color: #111827;
  background: #fff;
  font-family: inherit;
  resize: vertical;
}

.sa-textarea:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.sa-image-selected {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
}

.sa-image-name {
  color: #111827;
}

.sa-image-remove {
  appearance: none;
  border: none;
  background: none;
  color: #dc2626;
  cursor: pointer;
  font-size: 13px;
  padding: 0;
  font-family: inherit;
}

.sa-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
}

.sa-footer-left,
.sa-footer-right {
  display: flex;
  gap: 8px;
}
</style>
