import type { eventMessage } from '@/entity/Interface/Product/PayloadMessageIFrame'

export function findItemInArray<T>(
  array: T[],
  item: T,
  compareFn?: (a: T, b: T) => boolean
): T | undefined {
  if (compareFn) {
    return array.find((element) => compareFn(element, item))
  }
  return array.find((element) => element === item)
}

export function findIndexByKey<T>(array: T[], key: keyof T, value: any): number {
  return array.findIndex((item: T) => item[key] === value)
}

export function sentEventToParentBrowser(topic: string, sender: string, payload: object) {
  const eventPayload: eventMessage = { topic, sender, payload }
  if (validateEvent(eventPayload)) {
    window.parent.postMessage(JSON.stringify(eventPayload), '*')
  }
}

function validateEvent(event: eventMessage): boolean {
  const isTopicEmpty = event.topic === ''
  const isSenderEmpty = event.sender === ''
  const isPayloadEmpty = Object.keys(event.payload).length === 0

  return !(isTopicEmpty || isSenderEmpty || isPayloadEmpty)
}
