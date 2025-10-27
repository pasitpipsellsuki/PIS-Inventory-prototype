import type { PermissionState } from '@/entity/Interface/PiniaStore/permissionState'
import { defineStore } from 'pinia'

import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'

export const usePermission = defineStore('permission', {
  state: (): PermissionState => ({
    permissions: []
  }),
  actions: {
    SET_PERMISSION(value: string[]): void {
      this.permissions = value
    },
    GET_PERMISSION(value: PermissionListEnum): string {
      if (this.permissions.length === 0) {
        return ''
      }

      const permission = this.permissions.find((item) => item === value)
      return permission ? permission.trim() : ''
    },
    RESET_PERMISSION(): void {
      this.permissions = []
    }
  }
})
