import { type eventMessage } from '@/entity/Interface/Product/PayloadMessageIFrame'
import { isInWhiteListUrl } from '@/utils/IFrameEvent/whiteListValidation'

export function validateEvent(event: any, whiteListArray: string[]): boolean {
  const isJSON = isValidJSON(event.data);
  let isEventOriginInWhiteList = false;
  let isDataValidWithInterface = false;

  if (isJSON) {
    const jsonData = JSON.parse(event.data);
    isDataValidWithInterface = isValidInterfaceEventMessage(jsonData);
  }

  if (event.origin) {
    isEventOriginInWhiteList = isInWhiteListUrl(event.origin, whiteListArray);
  }

  return isDataValidWithInterface && isEventOriginInWhiteList;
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

