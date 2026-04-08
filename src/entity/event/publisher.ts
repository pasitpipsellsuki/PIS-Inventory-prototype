import type { eventMessage } from '../Interface/Product/PayloadMessageIFrame'
import { EVENT_TOPICS } from './topics'
import type { ConflictVersionInput } from './type'

export function sentEventModalConflictVersion(data: ConflictVersionInput) {
  publishEvent(
    EVENT_TOPICS.PRODUCT_CONFLICT_VERSION, {
    modal: {
      data
    }
  })
}

export function sentEventModalDeleteProduct(id: string, productName: string) {
  publishEvent(EVENT_TOPICS.MODAL_DELETE_PRODUCT, {
    modal: {
      message: 'คุณต้องการลบสินค้าหรือไม่',
      icon: {
        name: 'warning',
        color: 'ssk-color-red'
      },
      data: { id, productName }
    }
  })
}

export function sentEventToastDeleteProduct(msg: string, isSuccess: boolean = true) {
  publishEvent(EVENT_TOPICS.TOAST_DELETE_PRODUCT, {
    toast: {
      message: msg,
      type: isSuccess ? 'success' : 'error',
      icon: {
        style: 'round',
        color: isSuccess ? 'success' : 'danger',
        icon: 'solid-exclamation-circle'
      }
    }
  })
}

function validateEvent(event: eventMessage): boolean {
  const isTopicEmpty = event.topic === ''
  const isSenderEmpty = event.sender === ''
  const isPayloadEmpty = Object.keys(event.payload).length === 0

  return !(isTopicEmpty || isSenderEmpty || isPayloadEmpty)
}

export function sentEventToParentBrowser(topic: string, sender: string, payload: object) {
  const eventPayload: eventMessage = { topic, sender, payload }
  if (validateEvent(eventPayload)) {
    window.parent.postMessage(JSON.stringify(eventPayload), '*')
  }
}

function publishEvent(topic: string, payload: object) {
  sentEventToParentBrowser(topic, 'pis.product', payload)
}
