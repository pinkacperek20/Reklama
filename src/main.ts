import type { RouteRecordRaw } from 'vue-router'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
// Pages
import Index from './pages/index.vue'

import Services from './pages/Services.vue'
import './styles/main.css'

// Define routes
const routes: Array<RouteRecordRaw> = [
  { path: '/', component: Index },
  { path: '/services', component: Services },
]

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Mount app
createApp(App).use(router).mount('#app')
