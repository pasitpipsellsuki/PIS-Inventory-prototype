import { type BodyCookie, type DomainNameCookie } from '@/entity/Type/Identity/CookieBody'
import type { RouteLocationNormalized, Router } from 'vue-router'
import { useIframe } from '@/stores/Iframe/Iframe'
import { IdentityProvider } from '@/stores/Identity/IdentityProvider'

const VITE_DOMAIN_NAME_SELL_SUKI = import.meta.env.VITE_DOMAIN_NAME_SELL_SUKI
const MAIN_PAGE = '/product-list'
const SESSION_ERR_PAGE = '/session-expired'

export default function routeGuard(router: Router) {
  router.beforeResolve(async (route) => {
    await setQueryStringToStore(route)
    try {
      await setCookie(route)
      await IdentityProvider.checkSession()
      console.log('check session pass')
      if (route.path !== MAIN_PAGE) router.push(MAIN_PAGE)
    } catch (error) {
      if (route.path !== SESSION_ERR_PAGE) router.push(SESSION_ERR_PAGE)
    }
  })
}

async function setQueryStringToStore(route: RouteLocationNormalized): Promise<void> {
  return new Promise((resolve) => {
    const storeIframe = useIframe()
    if (storeIframe.appName) return resolve()

    const { app_name, ref_id, page_add_product, page_my_product } = route.query
    if (app_name) storeIframe.SET_APP_NAME(app_name as string)
    if (ref_id) storeIframe.SET_REF_ID(ref_id as string)
    if (page_add_product) storeIframe.SET_PAGE_ADD_PRODUCT(page_add_product as string)
    if (page_my_product) storeIframe.SET_PAGE_MY_PRODUCT(page_my_product as string)

    resolve()
  })
}

async function setCookie(route: RouteLocationNormalized): Promise<void> {
  const storeIframe = useIframe()
  const onPIS = storeIframe.appName === ''
  const devOnLocal = window.location.hostname === 'localhost'

  const cookieValue = route.query.cookie

  const body: BodyCookie = {
    value: cookieValue ? (cookieValue as string) : '',
    domain_name: VITE_DOMAIN_NAME_SELL_SUKI as DomainNameCookie
  }

  if (cookieValue) await IdentityProvider.setCookie(body)
}
