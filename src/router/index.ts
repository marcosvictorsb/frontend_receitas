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
    },
  ],
})

export default router
