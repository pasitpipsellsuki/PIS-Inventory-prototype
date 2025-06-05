import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { pushEventToDataLayer } from '../utils/GoogleTagManager/pushEventToDataLayer'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes
})

router.afterEach((to) => {
  pushEventToDataLayer({
    event: 'content_loaded',
    env: import.meta.env.VITE_ENV,
    page: to.path
  })
})

export default router
