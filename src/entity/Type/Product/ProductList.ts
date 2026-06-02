export type MenuEditItem = {
  name: string
  productId: string
  iconName: string
  action: MenuEditList
  isActive: boolean
}
export type MenuEditList = 'EDIT' | 'DELETE' | 'ADJUST_STOCK'
