export interface PermissionState {
  permissions: string[]
}

export enum PermissionListEnum {
  VIEW = 'view',
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  VIEW_STOCK = 'view_stock'
}
