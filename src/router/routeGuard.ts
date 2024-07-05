import type { RouteLocationNormalized, Router } from 'vue-router'
import type { RouterQueryPath } from '@/entity/Type/queryString/RouterQuery'
import { useIframe } from '@/stores/Iframe/Iframe'
import { IdentityProvider } from '@/stores/Identity/IdentityProvider'

const PRODUCT_LIST_PAGE = '/product-list'
const SESSION_ERR_PAGE = '/session-expired'
const UnAutorized = 401
const PermissionDenined = 403
const BadRequest = 400
const MsgErrInvalidQureyString = 'invalid query parameter'

export default function routeGuard(router: Router) {
  router.beforeResolve(async (route) => {
    const storeIframe = useIframe()
    await setQueryStringToStore(route)

    try {
      await checkSession(router, route, storeIframe.refId)
    } catch (error: any) {
      handleSessionError(router, route, error)
    }
  })
}

async function checkSession(router: Router, route: RouteLocationNormalized, refId: string) {
  await IdentityProvider.checkSession(refId)
  if (route.path === SESSION_ERR_PAGE) {
    router.push({ path: PRODUCT_LIST_PAGE, query: { ref_id: refId } })
  }
}

function handleSessionError(router: Router, route: RouteLocationNormalized, error: any) {
  const storeIframe = useIframe()
  const errorStatus: number = error.response?.status
  const errMessage: string = error.response?.data.error
  const isSessionErrorPage = route.path == SESSION_ERR_PAGE
  const isRefIdEmpty = !storeIframe.refId && Object.keys(route.query).length

  if (isSessionErrorPage) {
    if (isRefIdEmpty) router.replace({ path: SESSION_ERR_PAGE, query: {} })
    return
  }

  const errorCaseNeedtoNavigate =
    errorStatus === UnAutorized ||
    errorStatus === PermissionDenined ||
    (errorStatus === BadRequest && errMessage === MsgErrInvalidQureyString)

  if (errorCaseNeedtoNavigate) {
    const route: RouterQueryPath = { path: SESSION_ERR_PAGE }
    if (storeIframe.refId) route.query = { ref_id: storeIframe.refId }
    router.push(route)
  }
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
