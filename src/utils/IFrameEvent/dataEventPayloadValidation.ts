import { type eventMessage } from '@/entity/Interface/Product/PayloadMessageIFrame'
import { isInWhiteListUrl } from '@/utils/IFrameEvent/whiteListValidation'

export function validateEvent(event: any, whiteListArray: string[]): eventMessage | null {
  const isJSON = isValidJSON(event.data);
  let isEventOriginInWhiteList = false;

  if (!isJSON) return null

  const jsonData = JSON.parse(event.data);

  if (!isValidInterfaceEventMessage(jsonData)) return null

  if (event.origin) {
    isEventOriginInWhiteList = isInWhiteListUrl(event.origin, whiteListArray);
  }

  if (!isEventOriginInWhiteList) return null

  return jsonData
}

export function isValidInterfaceEventMessage(data: any): data is eventMessage {
  return (
    typeof data === 'object' &&
    typeof data.topic === 'string' &&
    typeof data.sender === 'string' &&
    typeof data.payload === 'object' &&
    'topic' in data &&
    'sender' in data &&
    'payload' in data
  )
}

export function isValidJSON(str: string): boolean {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
}

