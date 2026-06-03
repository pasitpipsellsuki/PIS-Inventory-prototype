import { defineStore } from 'pinia'
import { StockBreakdownProvider } from './StockBreakdownProvider'
import type { StockBreakdownState } from '@/entity/Interface/PiniaStore/StockBreakdownState'
import type { Product } from '@/entity/Type/Product/Product'
import { isPhysicalProduct } from '@/utils/productType'

// Held outside Pinia state because AbortController is non-serializable and must
// not be made reactive.
let activeController: AbortController | null = null

export const useStockBreakdown = defineStore('stockBreakdown', {
  state: (): StockBreakdownState => ({
    open: false,
    loading: false,
    error: null,
    locations: [],
    dataAsOf: null,
    currentProduct: null
  }),
  actions: {
    // No-stacking guard: ignore a repeat open for the product already shown.
    openBreakdown(product: Product) {
      // Stock features apply only to physical products (defense in depth).
      if (!isPhysicalProduct(product)) return
      if (this.open && this.currentProduct?.id === product.id) return
      this.open = true
      this.currentProduct = product
      this.error = null
      this.locations = []
      this.dataAsOf = null
      this.fetchBreakdown(product.id)
    },

    async fetchBreakdown(productId: string) {
      // Abandon any prior in-flight request before starting a new one.
      activeController?.abort()
      const controller = new AbortController()
      activeController = controller

      this.loading = true
      this.error = null
      try {
        const response = await StockBreakdownProvider.fetchBreakdown(
          productId,
          controller.signal
        )
        // Ignore a response that arrived after this request was superseded/aborted.
        if (activeController !== controller) return
        this.locations = response.data
        this.dataAsOf = new Date().toISOString()
      } catch (err) {
        if (controller.signal.aborted) return
        if (activeController !== controller) return
        this.error = err instanceof Error ? err.message : String(err)
      } finally {
        if (activeController === controller) {
          this.loading = false
          activeController = null
        }
      }
    },

    refresh() {
      if (!this.currentProduct) return
      this.fetchBreakdown(this.currentProduct.id)
    },

    // Closing aborts any in-flight request so no panel data lands afterward.
    close() {
      activeController?.abort()
      activeController = null
      this.open = false
      this.loading = false
      this.error = null
      this.locations = []
      this.dataAsOf = null
      this.currentProduct = null
    }
  }
})
