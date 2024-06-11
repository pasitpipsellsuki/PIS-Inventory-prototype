import type { type } from 'os'

export interface ProductItemParams {
  offset: number
  limit: number
  sortDir: string
  sortBy: string
  keyword: string
  type: string
  updated_at: string
  refId: string
}
