import './assets/main.css'

import ClickOutsideDirective from './utils/ClickOutsideDirective'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.directive('click-outside', ClickOutsideDirective)
app.use(createPinia())
app.use(router)

app.mount('#app')
