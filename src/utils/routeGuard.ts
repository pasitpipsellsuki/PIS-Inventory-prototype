import type { RouteLocationNormalized, Router } from 'vue-router'
import { useIframe } from '@/stores/Iframe/Iframe'
import { ProductListProvider } from '@/stores/ProductList/ProductListProvider'
const VITE_DOMAIN_NAME_SELL_SUKI = import.meta.env.VITE_DOMAIN_NAME_SELL_SUKI

export default function routeGuard(router: Router) {
  router.beforeResolve(async (route) => {
    setQueryStringToStore(route)
    setCookie(route)
    try {
      if (!document.cookie) throw new Error('No Cookie')
      await ProductListProvider.checkSession()
    } catch (error) {
      console.error('error on check session :>> ', error)
      if (route.path !== '/session-expired') router.push('/session-expired')
    }
  })
}

function setQueryStringToStore(route: RouteLocationNormalized) {
  const storeIframe = useIframe()
  if (storeIframe.appName) return

  const { app_name, ref_id, page_add_product, page_my_product } = route.query
  if (app_name) storeIframe.SET_APP_NAME(app_name as string)
  if (ref_id) storeIframe.SET_REF_ID(formatRefId(ref_id as string))
  if (page_add_product) storeIframe.SET_PAGE_ADD_PRODUCT(page_add_product as string)
  if (page_my_product) storeIframe.SET_PAGE_MY_PRODUCT(page_my_product as string)
}

function setCookie(route: RouteLocationNormalized) {
  const storeIframe = useIframe()
  const onPIS = storeIframe.appName === ''
  const devOnLocal = window.location.hostname === 'localhost'

  if (!onPIS && !devOnLocal) return

  const cookieOptions = {
    name: 'sellsuki_session',
    domain: VITE_DOMAIN_NAME_SELL_SUKI,
    path: '/',
    sameSite: 'None',
    secure: true,
    expireDate: 7
  }

  const date = new Date()
  date.setTime(date.getTime() + cookieOptions.expireDate * 24 * 60 * 60 * 1000)
  const expires = 'expires=' + date.toUTCString()

  const cookieValue = route.query.cookie

  if (cookieValue) {
    let cookieString = `${cookieOptions.name}=${cookieValue}; ${expires}; `
    if (!devOnLocal) cookieString += `'Domain=${cookieOptions.domain}; `
    cookieString += `path=${cookieOptions.path}; SameSite=${cookieOptions.sameSite}; Secure`

    document.cookie = cookieString
  }
}

function formatRefId(refId: string): string {
  return refId.replace(/:/g, '_')
}
