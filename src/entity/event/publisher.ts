import { useIframe } from '@/stores/Iframe/Iframe'
import type { eventMessage } from '../Interface/Product/PayloadMessageIFrame'
import { EVENT_TOPICS } from './topics'
import type { ConflictVersionInput } from './type'
import { WHITE_LIST_ARRAY } from '@/utils/constants'

// Cache parent origin check - do it once
let parentOrigin: string | null = null

function getParentOrigin(): string | null {
  if (parentOrigin !== null) {
    return parentOrigin
  }

  try {
    const origin = window.parent.location.origin
    if (origin && WHITE_LIST_ARRAY.includes(origin)) {
      parentOrigin = origin
      return origin
    } else {
      console.warn('[Publisher] Parent origin not in whitelist, will skip events:', origin)
      parentOrigin = '' // Empty means skip
      return ''
    }
  } catch (e) {
    console.warn(
      '[Publisher] Cannot access parent origin due to cross-origin restriction, will skip events'
    )
    parentOrigin = '' // Empty means skip
    return ''
  }
}

// Event Redirect
export function sentEventRedirectParent(page: 'pageAddProduct' | 'pageProductList') {
  const storeIframe = useIframe()
  const { pageAddProduct, pageMyProduct } = storeIframe
  const targetPage = page === 'pageAddProduct' ? pageAddProduct : pageMyProduct
  if (!targetPage) {
    console.warn(`"${page}" is empty`)
    return
  }

  const url = new URL(targetPage as string)
  publishEvent(EVENT_TOPICS.REDIRECT_PARENT, { origin: url.origin, path: url.pathname })
}

// Event Modal
export function sentEventModalConflictVersion(data: ConflictVersionInput) {
  publishEvent(EVENT_TOPICS.PRODUCT_CONFLICT_VERSION, {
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

export function sentEventModalDeleteSetting(index: number, name: string) {
  publishEvent(EVENT_TOPICS.MODAL_DELETE_SETTING, {
    modal: {
      message: 'คุณต้องการลบ Setting นี้ ใช่หรือไม่',
      icon: {
        name: 'warning',
        color: 'ssk-color-red'
      },
      data: { id: index, name }
    }
  })
}

export function sentEventModalDeleteVariant(index: number, name: string) {
  publishEvent(EVENT_TOPICS.MODAL_DELETE_VARIANT, {
    modal: {
      message: 'คุณต้องการลบ Variant นี้ ใช่หรือไม่',
      icon: {
        name: 'warning',
        color: 'ssk-color-red'
      },
      data: { id: index, name }
    }
  })
}

export function sentEventModalCancelForm(page: 'create' | 'update') {
  const messageMap = {
    create: 'ยกเลิกการเพิ่มสินค้า \n ยกเลิกและกลับไปหน้า สินค้าของฉันใช่หรือไม่',
    update: 'คุณต้องการ ยกเลิก การแก้ไข\nเพื่อกลับไปหน้า สินค้าของฉัน หรือไม่'
  }
  const message = messageMap[page]

  const eventMap = {
    create: EVENT_TOPICS.MODAL_CANCEL_ADD_PRODUCT,
    update: EVENT_TOPICS.MODAL_CANCEL_EDIT_PRODUCT
  } as const
  const event = eventMap[page]

  publishEvent(event, {
    modal: {
      message,
      icon: {
        name: 'warning',
        color: 'ssk-color-red'
      },
      warningText: 'ข้อมูลที่กรอกไว้ทั้งหมดจะไม่ได้รับการบันทึก'
    }
  })
}

// Event Toast
export function sentEventToast(
  page: 'list' | 'create' | 'update',
  msg: string,
  isSuccess: boolean = true
) {
  const eventMap = {
    list: EVENT_TOPICS.TOAST_DELETE_PRODUCT,
    create: EVENT_TOPICS.TOAST_CREATE_PRODUCT,
    update: EVENT_TOPICS.TOAST_UPDATE_PRODUCT
  } as const
  const event = eventMap[page]

  publishEvent(event, {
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

// Event Set Query String
export function sentEventSetQueryString(keyword: string, filter: string, page: string) {
  publishEvent(EVENT_TOPICS.SET_QUERY_STRING_PRODUCT_LIST, {
    queryString: {
      keyword,
      filter,
      page
    }
  })
}

function validateEvent(event: eventMessage): boolean {
  const isTopicEmpty = event.topic === ''
  const isSenderEmpty = event.sender === ''
  const isPayloadEmpty = Object.keys(event.payload).length === 0

  return !(isTopicEmpty || isSenderEmpty || isPayloadEmpty)
}

// Actual sender event message
export function sentEventToParentBrowser(topic: string, sender: string, payload: object) {
  const eventPayload: eventMessage = { topic, sender, payload }
  if (validateEvent(eventPayload)) {
    window.parent.postMessage(JSON.stringify(eventPayload), '*')
    // using * due to function get parent orign it's only get iframe origin not parent
    // PIS also using in many places. it will be enhance with event set parent in future
  }
}

// wrapper sent event sender as PIS
function publishEvent(topic: string, payload: object) {
  sentEventToParentBrowser(topic, 'pis.product', payload)
}
