import { WHITE_LIST_ARRAY } from "@/utils/constants"
import { validateEvent } from "@/utils/IFrameEvent/dataEventPayloadValidation"

type ReceiverEventMessage<T = unknown> = {
  topic: string
  sender: string
  payload: T
}

// LISTENERS LIST
const listeners = new Map<
  string,
  Set<(payload: unknown, event: ReceiverEventMessage<unknown>) => void>
>()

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
  callback: (payload: T, event: ReceiverEventMessage<T>) => void
) {
  ensureListener()

  if (!listeners.has(topic)) {
    listeners.set(topic, new Set())
  }

  listeners.get(topic)!.add(
    callback as unknown as (payload: unknown, event: ReceiverEventMessage<unknown>) => void
  )
}

export function removeEventIframeListener<T>(
  topic: string,
  callback: (payload: T, event: ReceiverEventMessage<T>) => void
) {
  const handlers = listeners.get(topic)
  if (!handlers) return

  handlers.delete(
    callback as unknown as (payload: unknown, event: ReceiverEventMessage<unknown>) => void
  )

  if (handlers.size === 0) {
    listeners.delete(topic)
  }
}

export function removeAllEventIframeListeners() {
  listeners.clear()
}