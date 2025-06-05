import './assets/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { loadGTMHead } from './utils/GoogleTagManager/gtmScriptHead'
import { loadGTMBody } from './utils/GoogleTagManager/gtmScriptBody'

import App from './App.vue'
import router from './router'

import ClickOutsideDirective from './utils/ClickOutsideDirective'
import routeGuard from './router/routeGuard'

const app = createApp(App)

app.directive('click-outside', ClickOutsideDirective)
app.use(createPinia())
app.use(router)

routeGuard(router)

loadGTMHead()
loadGTMBody()

app.mount('#app')
