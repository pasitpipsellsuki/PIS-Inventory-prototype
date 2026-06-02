import { defineStore } from 'pinia'
import { StockAdjustmentProvider } from './StockAdjustmentProvider'
import type { StockAdjustmentState } from '@/entity/Interface/PiniaStore/StockAdjustmentState'
import type { AdjustmentPayload } from '@/entity/Type/Product/StockAdjustment'

export const useStockAdjustment = defineStore('stockAdjustment', {
  state: (): StockAdjustmentState => ({
    submitting: false,
    lastError: null
  }),
  actions: {
    async submitAdjustment(payload: AdjustmentPayload) {
      this.submitting = true
      this.lastError = null
      try {
        const response = await StockAdjustmentProvider.submitAdjustment(payload)
        return response.data
      } catch (err) {
        this.lastError = err instanceof Error ? err.message : String(err)
        throw err
      } finally {
        this.submitting = false
      }
    }
  }
})
