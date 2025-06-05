import type { DataLayerEvent } from '@/types/dataLayerEvent'

export function pushEventToDataLayer(event: DataLayerEvent): void {
  window.dataLayer ??= []
  window.dataLayer.push(event)
}
