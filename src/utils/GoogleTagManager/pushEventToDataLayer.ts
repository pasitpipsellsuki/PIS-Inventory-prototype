import type { DataLayerEvent } from '@/types/dataLayerEvent'

export function pushEventToDataLayer(event: DataLayerEvent): void {
  // check if dataLayer is defined, if not, initialize it as empty array
  window.dataLayer ??= []
  window.dataLayer.push(event)
}
