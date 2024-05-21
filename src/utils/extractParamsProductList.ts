import type { ParamProductList } from '@/entity/Type/params/ProductListPage'
import type { LocationQuery, LocationQueryValue } from 'vue-router'

export default function extractParamsProductList(query: LocationQuery): ParamProductList {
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
