import { useIframe } from '@/stores/Iframe/Iframe'
import type { eventMessage } from '../Interface/Product/PayloadMessageIFrame'
import { EVENT_TOPICS } from './topics'
import type { ConflictVersionInput } from './type'
import { WHITE_LIST_ARRAY } from '@/utils/constants'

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

// Cache parent origin check — only the whitelist branch is safe to cache (deterministic).
// The appName branch is NOT cached: appName may not be set yet when the first event fires.
let parentOrigin: string | null = null

function getParentOrigin(appName: string): string {
  if (parentOrigin !== null) {
    return parentOrigin
  }

  try {
    if (document.referrer) {
      const origin = new URL(document.referrer).origin
      if (WHITE_LIST_ARRAY.includes(origin)) {
        parentOrigin = origin
        return origin
      }
      if (import.meta.env.DEV) console.warn('[Publisher] Parent origin not in whitelist:', origin)
    }
  } catch (e) {
    if (import.meta.env.DEV) console.warn('[Publisher] Could not parse document.referrer:', e)
  }

  // SECURITY NOTE: intentionally using '*' as targetOrigin.
  // window.parent.location.origin throws a SecurityError in cross-origin iframes,
  // making compile-time origin validation impossible here.
  // A proper fix requires the parent to send its origin via a pis.init handshake event,
  // but PIS is already embedded in many projects — adding that requirement is a breaking change.
  // Do NOT change to a hardcoded origin or remove without coordinating with all embedding projects.
  if (appName) {
    return '*'
  }

  return ''
}

// Actual sender event message
export function sentEventToParentBrowser(topic: string, sender: string, payload: object) {
  const eventPayload: eventMessage = { topic, sender, payload }
  const { appName } = useIframe()
  const origin = getParentOrigin(appName)
  if (validateEvent(eventPayload) && origin) {
    window.parent.postMessage(JSON.stringify(eventPayload), origin)
  }
}

// wrapper sent event sender as PIS
function publishEvent(topic: string, payload: object) {
  sentEventToParentBrowser(topic, 'pis.product', payload)
}
