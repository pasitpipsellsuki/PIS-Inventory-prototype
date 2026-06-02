export type StockLocation = {
  id: string
  name: string
  type: 'in_store' | 'warehouse'
  available: number
  unavailable: number
  reserve: number
  preorder: number
  quantity: number
  threshold: number | null
  updatedAt: string
}

export type StockPoolKey = 'available' | 'unavailable' | 'reserve' | 'preorder' | 'quantity'
