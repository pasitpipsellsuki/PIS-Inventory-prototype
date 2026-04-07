import { EVENT_TOPICS } from './topics'
import type { ConflictVersionInput } from './type'

function sendEvent(topic: string, payload: unknown) {
  window.parent.postMessage(
    JSON.stringify({
      topic,
      sender: 'pis.product',
      payload
    }),
    '*'
  )
}

export function sendConflictVersionEvent(data: ConflictVersionInput) {
  sendEvent(EVENT_TOPICS.PRODUCT_CONFLICT_VERSION, {
    modal: {
      data
    }
  })
} ``