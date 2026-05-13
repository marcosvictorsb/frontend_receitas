import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../views/LoginView.vue'),
    },
    {
      path: '/cadastro',
      component: () => import('../views/RegisterView.vue'),
    },
    {
      path: '/receitas',
      component: () => import('../views/RecipeView.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const token = localStorage.getItem('token')

  if (requiresAuth && !token) {
    next({ path: '/' })
  } else {
    next()
  }
})

export default router
