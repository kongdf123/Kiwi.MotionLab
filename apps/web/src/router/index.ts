import { createRouter, createWebHistory } from 'vue-router'

export default createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('../pages/dashboard/DashboardPage.vue'),
    },
    {
      path: '/session',
      name: 'session',
      component: () => import('../pages/sessions/SessionPage.vue'),
    },
    {
      path: '/analytics',
      name: 'analytics',
      component: () => import('@/pages/analytics/AnalyticsPage.vue'),
    },
  ],
})
