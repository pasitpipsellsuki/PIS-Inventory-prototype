import type { RouteLocationNormalized, Router } from 'vue-router'
import { useIframe } from '@/stores/Iframe/Iframe'

export default function routeGuard(router: Router) {
  router.beforeResolve(async (route) => {
    await setQueryStringToStore(route)
  })
}

async function setQueryStringToStore(route: RouteLocationNormalized): Promise<void> {
  return new Promise((resolve) => {
    const storeIframe = useIframe()
    const { app_name, ref_id, page_add_product, page_my_product } = route.query
    if (app_name) storeIframe.SET_APP_NAME(app_name as string)
    if (ref_id) storeIframe.SET_REF_ID(ref_id as string)
    if (page_add_product) storeIframe.SET_PAGE_ADD_PRODUCT(page_add_product as string)
    if (page_my_product) storeIframe.SET_PAGE_MY_PRODUCT(page_my_product as string)

    resolve()
  })
}
