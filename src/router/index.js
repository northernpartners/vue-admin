import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '../views/Dashboard.vue'
import Users from '../views/Users.vue'
import Projects from '../views/Projects.vue'

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/users', name: 'Users', component: Users },
  { path: '/projects', name: 'Projects', component: Projects },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
