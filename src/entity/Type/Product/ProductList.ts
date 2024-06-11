export type MenuEditItem = {
  name: string
  productId: string
  action: MenuEditList
}
export type MenuEditList = 'EDIT' | 'DELETE'
