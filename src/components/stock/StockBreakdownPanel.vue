<template>
  <div
    v-if="store.open"
    class="sb-overlay"
    @mousedown.self="onBackdrop"
  >
    <div
      ref="panelEl"
      class="sb-panel"
      role="dialog"
      aria-modal="true"
      :aria-label="bi(text.panel_title)"
      tabindex="-1"
      @keydown.esc="onEsc"
    >
      <div class="sb-header">
        <div class="sb-header-text">
          <div class="sb-title">{{ bi(text.panel_title) }}</div>
          <span v-if="store.currentProduct" class="sb-product-name">
            {{ store.currentProduct.productName }}
          </span>
        </div>
        <button
          ref="closeBtn"
          type="button"
          class="sb-close"
          :aria-label="bi(text.button_close)"
          @click="store.close()"
        >
          ×
        </button>
      </div>

      <!-- Pinned total — stays visible regardless of body scroll (AC9). -->
      <div class="sb-total">
        <span class="sb-total-label">{{ bi(text.total_on_hand) }}</span>
        <span class="sb-total-value">{{ formatNumber(totalOnHand) }}</span>
      </div>

      <div class="sb-body">
        <div v-if="store.loading" class="sb-state sb-state-loading">
          <ssk-text>{{ bi(text.loading) }}</ssk-text>
        </div>

        <div v-else-if="store.error" class="sb-state sb-state-error">
          <ssk-text color="danger.700">{{ bi(text.error_load) }}</ssk-text>
          <ssk-button size="sm" variant="outline" color="black" themeColor="gray" @click="store.refresh()">
            {{ bi(text.button_retry) }}
          </ssk-button>
        </div>

        <div v-else-if="store.locations.length === 0" class="sb-state sb-state-empty">
          <ssk-text color="gray.600">{{ bi(text.no_location) }}</ssk-text>
        </div>

        <table v-else class="sb-table">
          <thead>
            <tr>
              <th class="sb-th sb-th-name">{{ bi(text.col_location) }}</th>
              <th class="sb-th sb-th-num">{{ bi(text.col_on_hand) }}</th>
              <th class="sb-th sb-th-num">{{ bi(text.col_reserved) }}</th>
              <th class="sb-th sb-th-num">{{ bi(text.col_available) }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.id" class="sb-row">
              <td class="sb-td sb-td-name">{{ row.name }}</td>
              <td class="sb-td sb-td-num">{{ formatNumber(row.onHand) }}</td>
              <td class="sb-td sb-td-num">{{ formatNumber(row.reserved) }}</td>
              <td class="sb-td sb-td-num" :class="{ 'is-oversold': row.oversold }">
                {{ formatNumber(row.available) }}
                <span v-if="row.oversold" class="sb-oversold-flag">{{ bi(text.oversold_flag) }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sb-footer">
        <span v-if="store.dataAsOf" class="sb-as-of">{{ dataAsOfLabel }}</span>
        <span v-else class="sb-as-of"></span>
        <ssk-button
          size="sm"
          variant="outline"
          color="black"
          themeColor="gray"
          :disabled="store.loading"
          @click="store.refresh()"
        >
          {{ bi(text.button_refresh) }}
        </ssk-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useStockBreakdown } from '@/stores/StockBreakdown/StockBreakdownModule'
import { formatNumberWithComma, getUpdatedTime } from '@/utils/productTable'
import text from '@/locales/stock-breakdown.json'

type BiEntry = { th: string; en: string }

function bi(entry: BiEntry): string {
  return `${entry.th} / ${entry.en}`
}

const store = useStockBreakdown()

const panelEl = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLElement | null>(null)

// Negative on-hand must show the real value, not be clamped (AC9). The comma
// formatter only handles digit grouping, so format the magnitude and re-add sign.
function formatNumber(n: number): string {
  const sign = n < 0 ? '-' : ''
  return sign + formatNumberWithComma(String(Math.abs(Math.trunc(n))))
}

const rows = computed(() =>
  store.locations.map((loc) => {
    const onHand = Number(loc.quantity) || 0
    const reserved = Number(loc.reserve) || 0
    const available = onHand - reserved
    return {
      id: loc.id,
      name: loc.name,
      onHand,
      reserved,
      available,
      oversold: available < 0
    }
  })
)

const totalOnHand = computed(() =>
  store.locations.reduce((sum, loc) => sum + (Number(loc.quantity) || 0), 0)
)

const dataAsOfLabel = computed(() => {
  if (!store.dataAsOf) return ''
  const time = getUpdatedTime(store.dataAsOf)
  return `${text.data_as_of.th.replace('{time}', time)} / ${text.data_as_of.en.replace('{time}', time)}`
})

function onEsc() {
  store.close()
}

function onBackdrop() {
  store.close()
}

// Focus management: move focus into the panel on open.
watch(
  () => store.open,
  async (isOpen) => {
    if (isOpen) {
      await nextTick()
      closeBtn.value?.focus()
    }
  }
)

// Abort any in-flight request if the panel host is torn down while loading.
onBeforeUnmount(() => {
  if (store.open) store.close()
})
</script>

<style scoped>
.sb-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(17, 24, 39, 0.55);
}

.sb-panel {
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

.sb-panel:focus {
  outline: none;
}

.sb-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px 24px 12px;
  border-bottom: 1px solid #e5e7eb;
}

.sb-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
}

.sb-product-name {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  color: #6b7280;
}

.sb-close {
  appearance: none;
  border: none;
  background: none;
  font-size: 24px;
  line-height: 1;
  color: #6b7280;
  cursor: pointer;
  /* Mobile-sized touch target (AC11). */
  min-width: 44px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sb-close:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
  border-radius: 8px;
}

.sb-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  background: #f3f4f6;
  border-bottom: 1px solid #e5e7eb;
}

.sb-total-label {
  font-size: 13px;
  color: #6b7280;
}

.sb-total-value {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
}

.sb-body {
  padding: 8px 24px;
  overflow-y: auto;
  flex: 1;
}

.sb-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px 0;
  text-align: center;
}

.sb-table {
  width: 100%;
  border-collapse: collapse;
}

.sb-th {
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
  text-align: left;
  padding: 10px 8px;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  background: #fff;
}

.sb-th-num {
  text-align: right;
}

.sb-td {
  font-size: 14px;
  color: #111827;
  padding: 10px 8px;
  border-bottom: 1px solid #f3f4f6;
}

.sb-td-num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.sb-td-num.is-oversold {
  color: #dc2626;
  font-weight: 600;
}

.sb-oversold-flag {
  display: inline-block;
  margin-left: 6px;
  font-size: 10px;
  font-weight: 600;
  color: #dc2626;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 4px;
  padding: 1px 4px;
  vertical-align: middle;
}

.sb-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 24px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
}

.sb-as-of {
  font-size: 12px;
  color: #6b7280;
}
</style>
