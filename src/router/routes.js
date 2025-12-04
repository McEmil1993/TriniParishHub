import AuthLayout from 'layouts/AuthLayout.vue'
import MainLayout from 'layouts/MainLayout.vue'
import ErrorLayout from 'layouts/ErrorLayout.vue'

import LoginPage from 'pages/LoginPage.vue'
import DashboardPage from 'pages/DashboardPage.vue'
import ErrorNotFound from 'pages/ErrorNotFound.vue'
import UsersPage from 'pages/UsersPage.vue'

import ParishionersPage from 'pages/ParishionersPage.vue'


const routes = [
  {
    path: '/login',
    component: AuthLayout,
    children: [
      { path: '', component: LoginPage }
    ]
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/dashboard' },
      {
        path: 'dashboard',
        component: DashboardPage,
        meta: { requiresAuth: true }
      }
    ]
  }
  ,
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/users' },
      {
        path: 'users',
        component: UsersPage,
        meta: { requiresAuth: true }
      }
    ]
  },
   {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/parishioners' },
      {
        path: 'parishioners',
        component: ParishionersPage,
        meta: { requiresAuth: true }
      }
    ]
  },
  

  

  // 🟥 ERROR PAGE ROUTE
  {
    path: '/:catchAll(.*)*',
    component: ErrorLayout,
    children: [
      { path: '', component: ErrorNotFound }
    ]
  }
]

export default routes
