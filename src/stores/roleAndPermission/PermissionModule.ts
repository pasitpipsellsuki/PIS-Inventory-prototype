import type { PermissionState } from '@/entity/Interface/PiniaStore/permissionState'
import { defineStore } from 'pinia'

import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'
import { PermissionProvider } from './PermissionProvider'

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
    },
    async getPermissionList(refID: string) {
      try {
        const response = await PermissionProvider.getPermissions(refID)
        this.permissions = response.data.permission_list
      } catch (error: any) {
        throw new Error(`unknown error: ${error}`)
      }
    }
  }
})
