import { createRouter, createWebHistory } from 'vue-router' 

export default createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('../pages/DashboardPage.vue'),
    },
  ],
})
