import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('@/views/DashboardView.vue'),
    },
    {
      path: '/employees',
      name: 'employees',
      component: () => import('@/views/EmployeesView.vue'),
    },
    {
      path: '/time-entries',
      name: 'time-entries',
      component: () => import('@/views/TimeEntriesView.vue'),
    },
  ]
})

export default router