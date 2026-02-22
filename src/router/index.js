import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/pages/landing/LandingPage.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import RegisterPage from '@/pages/auth/RegisterPage.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import Dashboard from '@/pages/admin/Dashboard.vue'
import Admissions from '@/pages/admin/Admissions.vue'
import Students from '@/pages/admin/Students.vue'
import StudentDetail from '@/pages/admin/StudentDetail.vue'
import Teachers from '@/pages/admin/Teachers.vue'
import Training from '@/pages/admin/Training.vue'
import ClassDetail from '@/pages/admin/ClassDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: LandingPage
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/pages/auth/RegisterPage.vue')
    },
    {
      path: '/admin',
      component: AdminLayout,
      children: [
        {
          path: 'dashboard',
          name: 'admin-dashboard',
          component: Dashboard
        },
        {
          path: 'admissions',
          name: 'admin-admissions',
          component: Admissions
        },
        {
          path: 'students',
          name: 'admin-students',
          component: Students
        },
        // BƯỚC 2: Thêm route chi tiết với tham số :id
        {
          path: 'students/:id',
          name: 'admin-student-detail',
          component: StudentDetail
        },
        {
          path: 'teachers',
          name: 'admin-teachers',
          component: Teachers
        },
        {
          path: 'training', // Đường dẫn sẽ là /admin/training
          name: 'admin-training',
          component: Training
        },
        {
          path: 'training/class/:id', // Đường dẫn động có ID
          name: 'admin-class-detail',
          component: ClassDetail
        }
      ]
    }
  ]
})

export default router