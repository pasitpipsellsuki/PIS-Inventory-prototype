import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { loadGTMBody, loadGTMHead } from './utils/GoogleTagManager/gtmScriptLoad'

import App from './App.vue'
import router from './router'

import ClickOutsideDirective from './utils/ClickOutsideDirective'
import routeGuard from './router/routeGuard'
import { useTheme } from '@/composable/theme'
import { WHITE_LIST_ARRAY } from './utils/constants'

const app = createApp(App)

useTheme(WHITE_LIST_ARRAY)

app.directive('click-outside', ClickOutsideDirective)
app.use(createPinia())
app.use(router)

routeGuard(router)

loadGTMHead()
loadGTMBody()

app.mount('#app')
