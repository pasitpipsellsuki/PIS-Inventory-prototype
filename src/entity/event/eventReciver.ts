import { WHITE_LIST_ARRAY } from '@/utils/constants'
import { validateEvent } from '@/utils/IFrameEvent/dataEventPayloadValidation'

type ReceiverEventMessage<T = unknown> = {
  topic: string
  sender: string
  payload: T
}

type RawHandler = (payload: unknown, event: ReceiverEventMessage<unknown>) => void

const listeners = new Map<string, Set<RawHandler>>()
const wrapMap = new WeakMap<Function, RawHandler>() // original → wrapped

let isListening = false

// HANDLER EVENT
function handleMessage(event: MessageEvent) {
  try {
    if (!validateEvent(event, WHITE_LIST_ARRAY)) return

    const data: ReceiverEventMessage = JSON.parse(event.data)
    if (!data?.topic) return

    const handlers = listeners.get(data.topic)
    if (!handlers) return

    handlers.forEach((cb) => cb(data.payload, data))
  } catch (e) {
    console.error('[EventReceiver] failed to handle message', e)
  }
}

// ASSIGN RECEIVER EVNT
function ensureListener() {
  if (!isListening) {
    window.addEventListener('message', handleMessage)
    isListening = true
  }
}

export function addEventIframeListener<T>(
  topic: string,
  callback: (payload: T, event: ReceiverEventMessage<T>) => void,
  guard?: (payload: unknown) => payload is T // ← new, optional
) {
  ensureListener()

  const wrapped: RawHandler = (payload, event) => {
    if (guard && !guard(payload)) {
      console.warn(`[EventReceiver] invalid payload for topic "${topic}"`, payload)
      return
    }
    callback(payload as T, event as ReceiverEventMessage<T>)
  }

  wrapMap.set(callback, wrapped) // remember original → wrapped

  if (!listeners.has(topic)) {
    listeners.set(topic, new Set())
  }
  listeners.get(topic)!.add(wrapped)
}

export function removeEventIframeListener<T>(
  topic: string,
  callback: (payload: T, event: ReceiverEventMessage<T>) => void
) {
  const handlers = listeners.get(topic)
  if (!handlers) return

  const wrapped = wrapMap.get(callback) // look up wrapped version
  if (wrapped) {
    handlers.delete(wrapped)
    wrapMap.delete(callback)
  }

  if (handlers.size === 0) {
    listeners.delete(topic)
  }

  // Clean up window listener if no more listeners
  if (listeners.size === 0) {
    window.removeEventListener('message', handleMessage)
    isListening = false
  }
}

export function removeAllEventIframeListeners() {
  listeners.clear()
  if (isListening) {
    window.removeEventListener('message', handleMessage)
    isListening = false
  }
}
