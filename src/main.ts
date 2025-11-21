import type { RouteRecordRaw } from 'vue-router'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

// Pages
import Index from './pages/index.vue'
import Category from './pages/offers/[categorySlug].vue'
// Styles
import './styles/main.css'

const routes: Array<RouteRecordRaw> = [
  { path: '/', component: Index },
  { path: '/offers/:categorySlug', component: Category },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

createApp(App).use(router).mount('#app')
