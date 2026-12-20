import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore.js'
import LandingView from '../views/LandingView.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import StudentsView from '../views/StudentsView.vue'
import ProfileView from '../views/ProfileView.vue'
import SubjectsView from '../views/SubjectsView.vue'
import EnrollmentsView from '../views/EnrollmentsView.vue'
import SettingsView from '../views/SettingsView.vue'
import StudentDetailView from '../views/StudentDetailView.vue'
import SignupView from '../views/SignupView.vue'

const routes = [
  { path: '/', name: 'Landing', component: LandingView },
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/signup', name: 'Signup', component: SignupView },
  { 
    path: '/dashboard', 
    name: 'Dashboard', 
    component: DashboardView,
    meta: { requiresAuth: true, role: 'admin' }
  },
  { 
    path: '/students', 
    name: 'Students', 
    component: StudentsView,
    meta: { requiresAuth: true, role: 'admin' }
  },
  { 
    path: '/students/:id', 
    name: 'StudentDetail', 
    component: StudentDetailView,
    meta: { requiresAuth: true, role: 'admin' }
  },
  { 
    path: '/subjects', 
    name: 'Subjects', 
    component: SubjectsView,
    meta: { requiresAuth: true, role: 'admin' }
  },
  { 
    path: '/enrollments', 
    name: 'Enrollments', 
    component: EnrollmentsView,
    meta: { requiresAuth: true, role: 'admin' }
  },
  { 
    path: '/profile', 
    name: 'Profile', 
    component: ProfileView,
    meta: { requiresAuth: true, role: 'student' }
  },
  { 
    path: '/settings', 
    name: 'Settings', 
    component: SettingsView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  await authStore.checkSession()
  
  if (to.meta.requiresAuth && !authStore.user) {
    next('/login')
  } else if (to.meta.role && authStore.role !== to.meta.role) {
    next(authStore.role === 'admin' ? '/dashboard' : '/profile')
  } else {
    next()
  }
})

export default router