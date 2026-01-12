// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/somni' },
  { path: '/somni',   name: 'Somni',   component: () => import('../pages/Somni.vue') },
  { path: '/memoria', name: 'Memoria', component: () => import('../pages/Memoria.vue') },
  { path: '/ruta',    name: 'Ruta',    component: () => import('../pages/Ruta.vue') },

  // AFEGEIX AQUESTA LÍNIA (ja està tot correcte)
  { path: '/about',   name: 'About',   component: () => import('../pages/About.vue') }
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})