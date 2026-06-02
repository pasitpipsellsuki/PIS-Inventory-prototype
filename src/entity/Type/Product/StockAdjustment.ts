export type AdjustmentType = 'add' | 'decrease'

export type AdjustmentReason =
  | 'purchase_order'
  | 'transfer_in'
  | 'return'
  | 'correction'
  | 'initial_stock'
  | 'restore_to_available'
  | 'transfer_out'
  | 'robbery'
  | 'write_off'
  | 'discontinuation'
  | 'damaged'
  | 'expired'
  | 'lost'
  | 'other'

export type AdjustmentPayload = {
  productId: string
  locationId: string
  type: AdjustmentType
  reason: AdjustmentReason
  quantity: number
  poNumber?: string | null
  note?: string | null
  imageName?: string | null
}

export const ADJUSTMENT_REASONS_ADD: { value: AdjustmentReason; labelKey: string }[] = [
  { value: 'purchase_order', labelKey: 'reason_purchase_order' },
  { value: 'transfer_in', labelKey: 'reason_transfer_in' },
  { value: 'return', labelKey: 'reason_return' },
  { value: 'correction', labelKey: 'reason_correction' },
  { value: 'initial_stock', labelKey: 'reason_initial_stock' },
  { value: 'restore_to_available', labelKey: 'reason_restore_to_available' },
  { value: 'other', labelKey: 'reason_other' }
]

export const ADJUSTMENT_REASONS_DECREASE: { value: AdjustmentReason; labelKey: string }[] = [
  { value: 'transfer_out', labelKey: 'reason_transfer_out' },
  { value: 'robbery', labelKey: 'reason_robbery' },
  { value: 'write_off', labelKey: 'reason_write_off' },
  { value: 'discontinuation', labelKey: 'reason_discontinuation' },
  { value: 'damaged', labelKey: 'reason_damaged' },
  { value: 'expired', labelKey: 'reason_expired' },
  { value: 'lost', labelKey: 'reason_lost' },
  { value: 'other', labelKey: 'reason_other' }
]
