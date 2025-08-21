import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/home/HomeView.vue'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'dashboard' },
  },
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/auth/LoginView.vue'),
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('../views/dashboard/DashboardView.vue'),
  },
  {
    path: '/users',
    name: 'users',
    component: () => import('../views/user/UserViev.vue'),
  },
  {
    path: '/show-auth-user',
    name: 'show-auth-user',
    component: () => import('../views/user/AuthUserView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Global navigation guard
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Check auth status if unknown
  if (authStore.user === null) {
    await authStore.checkAuth()
  }

  const isLoggedIn = authStore.isAuthenticated

  // Redirect logged-in users away from /login
  if (to.name === 'login' && isLoggedIn) {
    return next({ name: 'dashboard' })
  }

  // Allow access to login page if not logged in
  if (to.name === 'login') {
    return next()
  }

  // Require auth for all other routes
  if (!isLoggedIn && to.name !== 'login') {
    return next({ name: 'login' })
  }

  // Proceed normally
  next()
})

export default router
