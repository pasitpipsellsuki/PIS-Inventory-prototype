import type { RouteLocationNormalized, Router } from 'vue-router'
import { useIframe } from '@/stores/Iframe/Iframe'
import { ProductListProvider } from '@/stores/ProductList/ProductListProvider'
const VITE_DOMAIN_NAME_SELL_SUKI = import.meta.env.VITE_DOMAIN_NAME_SELL_SUKI

export default function routeGuard(router: Router) {
  router.beforeResolve(async (route) => {
    await setQueryStringToStore(route)
    console.log('Before SET cookie :>> ', document.cookie)
    await setCookie(route)
    console.log('After SET cookie :>> ', document.cookie)
    try {
      await ProductListProvider.checkSession()
    } catch (error) {
      console.error('error on check session :>> ', error)
      if (route.path !== '/session-expired') router.push('/session-expired')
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
  return new Promise((resolve) => {
    const storeIframe = useIframe()
    const onPIS = storeIframe.appName === ''
    const devOnLocal = window.location.hostname === 'localhost'

    const cookieOptions = {
      name: 'sellsuki_session',
      domain: VITE_DOMAIN_NAME_SELL_SUKI,
      path: '/',
      sameSite: 'None',
      secure: true,
      expireDate: 7
    }

    console.error('domain :>> ', VITE_DOMAIN_NAME_SELL_SUKI)
    console.log('devOnLocal :>> ', devOnLocal)

    const date = new Date()
    date.setTime(date.getTime() + cookieOptions.expireDate * 24 * 60 * 60 * 1000)
    const expires = 'expires=' + date.toUTCString()

    const cookieValue = route.query.cookie

    if (cookieValue) {
      let cookieString = `${cookieOptions.name}=${cookieValue}; ${expires}; `
      if (!devOnLocal) cookieString += `Domain=${cookieOptions.domain}; `
      cookieString += `path=${cookieOptions.path}; SameSite=${cookieOptions.sameSite}; Secure`

      let cookieString2 = `ory_kratos_session=${cookieValue}; ${expires}; `
      if (!devOnLocal) cookieString2 += `Domain=${cookieOptions.domain}; `
      cookieString2 += `path=${cookieOptions.path}; SameSite=${cookieOptions.sameSite}; Secure`

      document.cookie = cookieString
      document.cookie = cookieString2

      document.cookie = 'ory_kratos_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      document.cookie = 'sellsuki_session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'

      document.cookie = cookieString
      document.cookie = cookieString2

      document.cookie = `test=cookieValue; Domain=.dev.sellsuki.com; path=/; SameSite=None; Secure`
    }

    resolve()
  })
}
