import AuthLayout from 'layouts/AuthLayout.vue'
import MainLayout from 'layouts/MainLayout.vue'
import ErrorLayout from 'layouts/ErrorLayout.vue'

import LoginPage from 'pages/LoginPage.vue'
import DashboardPage from 'pages/DashboardPage.vue'
import ErrorNotFound from 'pages/ErrorNotFound.vue'
// import UsersPage from 'pages/UsersPage.vue'

import ParishionersPage from 'pages/ParishionersPage.vue'
import ChapelPage from 'pages/ChapelPage.vue'
import CertificateRequestPage from '../pages/CertificateRequestPage.vue'
import SchedulePage from 'pages/SchedulePage.vue'
import BaptismPage from 'pages/BaptismPage.vue'
import ConfirmationPage from 'pages/ConfirmationPage.vue'
import MarriagePage from 'pages/MarriagePage.vue'
import DeathPage from 'pages/DeathPage.vue'
import ReportAnalyticsaPage from 'pages/ReportAnalyticsPages.vue'
import UsersManagementPage from 'pages/UsersManagementPages.vue'
import RolePermissionPage from 'pages/RolePermissionPage.vue'
import BaptismListRequestPage from 'pages/BaptismListRequestPage.vue'
import MarreageListRequestPage from 'pages/MarriageListRequestPage.vue'
import DeathListtRequestPage from 'pages/DeathListRequestPage.vue'

const routes = [
  {
    path: '/login',
    component: AuthLayout,
    children: [{ path: '', component: LoginPage }],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/dashboard' },
      {
        path: 'dashboard',
        component: DashboardPage,
        meta: { requiresAuth: true },
      },
    ],
  },
  // {
  //   path: '/',
  //   component: MainLayout,
  //   children: [
  //     { path: '', redirect: '/users' },
  //     {
  //       path: 'users',
  //       component: UsersPage,
  //       meta: { requiresAuth: true },
  //     },
  //   ],
  // },
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/parishioners' },
      {
        path: 'parishioners',
        component: ParishionersPage,
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/chapel' },
      {
        path: 'chapel',
        component: ChapelPage,
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/certificaterequest' },
      {
        path: 'certificaterequest',
        component: CertificateRequestPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/schedule' },
      {
        path: 'schedule',
        component: SchedulePage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/baptism' },
      {
        path: 'baptism',
        component: BaptismPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/confirmation' },
      {
        path: 'confirmation',
        component: ConfirmationPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/marriage' },
      {
        path: 'marriage',
        component: MarriagePage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/death' },
      {
        path: 'death',
        component: DeathPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/reportsanalytics' },
      {
        path: 'reportsanalytics',
        component: ReportAnalyticsaPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/usersmanagement' },
      {
        path: 'usersmanagement',
        component: UsersManagementPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/rolepermission' },
      {
        path: 'rolepermission',
        component: RolePermissionPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/baptismlistrequest' },
      {
        path: 'baptismlistrequest',
        component: BaptismListRequestPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/marriagelistrequest' },
      {
        path: 'marriagelistrequest',
        component: MarreageListRequestPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', redirect: '/deathlistrequest' },
      {
        path: 'deathlistrequest',
        component: DeathListtRequestPage,
        meta: { requiresAuth: true },
      },
    ],
  },

  // 🟥 ERROR PAGE ROUTE
  {
    path: '/:catchAll(.*)*',
    component: ErrorLayout,
    children: [{ path: '', component: ErrorNotFound }],
  },
]

export default routes
