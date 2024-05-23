import type { eventMessage } from '@/entity/Interface/Product/PayloadMessageIFrame'
import type { queryStringProductList } from '@/entity/Type/queryString/ProductListPage'
import type { LocationQuery, LocationQueryValue } from 'vue-router'

export function extractQueryStringProductList(query: LocationQuery): queryStringProductList {
  const keyword = query.keyword ? getStringQuery(query.keyword) : ''
  const filter = query.filter ? getStringQuery(query.filter) : ''
  const page = query.page ? getStringQuery(query.page) : ''

  return { keyword, filter, page }
}

function getStringQuery(query: LocationQueryValue | LocationQueryValue[]): string {
  if (!query) return ''

  if (Array.isArray(query)) {
    return query.map((item) => item?.toString()).join('&')
  } else {
    return query.toString()
  }
}

export function updatedQueryStringFilter(query: LocationQuery, filterTH: string): LocationQuery {
  return { ...query, filter: filterTH, page: '' }
}

export function updatedQueryStringKeyword(query: LocationQuery, keyword: string): LocationQuery {
  return { ...query, keyword: keyword, page: '' }
}

export function updatedQueryStringPage(query: LocationQuery, page: string): LocationQuery {
  return { ...query, page: page }
}

export function updatedQueryStringProductList(
  query: LocationQuery,
  queryString: queryStringProductList
): LocationQuery {
  return {
    ...query,
    filter: queryString.filter,
    keyword: queryString.keyword,
    page: queryString.page
  }
}

export function callEventProductList(topic: string, sender: string, payload: object) {
  const eventPayload: eventMessage = { topic, sender, payload }
  if (validateEventProduct(eventPayload)) {
    window.parent.postMessage(JSON.stringify(eventPayload), '*')
  }
}

function validateEventProduct(event: eventMessage): boolean {
  const isTopicEmpty = event.topic === ''
  const isSenderEmpty = event.sender === ''
  const isPayloadEmpty = Object.keys(event.payload).length === 0

  return !(isTopicEmpty || isSenderEmpty || isPayloadEmpty)
}
