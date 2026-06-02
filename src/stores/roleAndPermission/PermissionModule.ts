import type { PermissionState } from '@/entity/Interface/PiniaStore/permissionState'
import { defineStore } from 'pinia'

import { PermissionListEnum } from '@/entity/Interface/PiniaStore/permissionState'
import { PermissionProvider } from './PermissionProvider'
import router from '../../router'
import { useIframe } from '../Iframe/Iframe'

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
    async checkPermission(value: PermissionListEnum) {
      const iframeStore = useIframe()
      const refId = iframeStore.refId
      if (import.meta.env.VITE_BYPASS_AUTH === 'true') {
        if (this.permissions.length === 0) {
          this.SET_PERMISSION(['view', 'create', 'update', 'delete', 'view_stock'])
        }
        return
      }
      try {
        if (this.permissions.length === 0) {
          const response = await PermissionProvider.getPermissions(refId)
          this.SET_PERMISSION(response.data.permission_list)
        }

        const permissionAllowed = this.GET_PERMISSION(value)
        if (!permissionAllowed) {
          router.push({ path: '/session-expired', query: { ref_id: refId } })
          throw new Error('permission_denied')
        }
      } catch (error) {
        router.push({ path: '/session-expired', query: { ref_id: refId } })
      }
    }
  }
})
