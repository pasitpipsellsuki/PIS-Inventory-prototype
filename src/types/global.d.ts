import { DataLayerEvent } from './dataLayerEvent'

declare global {
  interface Window {
    dataLayer: DataLayerEvent[]
  }
}
