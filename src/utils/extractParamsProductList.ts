import type { ParamProductList } from '@/entity/Type/params/ProductListPage'

export default function extractParamsProductList(params: string): ParamProductList | null {
  if (params === '&keyword=&filter=&page=') return { keyword: '', filter: '', page: '' }

  const regex = /(?:&keyword=([^&]*))?(?:&filter=([^&]*))?(?:&page=([^&]*))?/
  const match = params.match(regex)

  if (match) {
    const keyword = match[1] ? match[1] : ''
    const filter = match[2] ? match[2] : ''
    const page = match[3] ? match[3] : ''
    return { keyword, filter, page }
  } else {
    return null
  }
}
