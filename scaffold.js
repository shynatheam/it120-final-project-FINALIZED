const fs = require('fs');
const path = require('path');

const files = {
  ".env": `VITE_SUPABASE_URL=https://qjulgxujfbyhruxbjohr.supabase.co
VITE_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFqdWxneHVqZmJ5aHJ1eGJqb2hyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4MDAzNzUsImV4cCI6MjA5NTM3NjM3NX0.8V15bVOtqnZ7HRqyDYqnUJjRK5JkOekBPMt6JI019kc
`,
  "package.json": `{
  "name": "sms-vue-supabase",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.39.3",
    "lucide-vue-next": "^0.323.0",
    "pinia": "^2.1.7",
    "vue": "^3.4.15",
    "vue-router": "^4.2.5"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.3",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.33",
    "tailwindcss": "^3.4.1",
    "vite": "^5.0.12"
  }
}`,
  "vite.config.js": `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})`,
  "tailwind.config.js": `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        primary_hover: '#1d4ed8'
      }
    },
  },
  plugins: [],
}`,
  "postcss.config.js": `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,
  "index.html": `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Student Management System</title>
  </head>
  <body class="bg-gray-50 text-gray-900 font-sans antialiased">
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>`,
  "src/main.js": `import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './style.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')`,
  "src/style.css": `@tailwind base;
@tailwind components;
@tailwind utilities;

.btn-primary {
  @apply bg-primary text-white px-4 py-2 rounded-md hover:bg-primary_hover transition disabled:opacity-50;
}
.input-field {
  @apply w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary;
}`,
  "src/App.vue": `<template>
  <router-view />
</template>`,
  "src/lib/supabase.js": `import { createClient } from '@supabase/supabase-js'

export class SupabaseClient {
  static instance = null
  
  static getInstance() {
    if (!SupabaseClient.instance) {
      const url = import.meta.env.VITE_SUPABASE_URL || ''
      const key = import.meta.env.VITE_SUPABASE_KEY || ''
      SupabaseClient.instance = createClient(url, key)
    }
    return SupabaseClient.instance
  }
}`,
  "src/models/Student.js": `export class Student {
  constructor(data) {
    this.id = data.id;
    this.user_id = data.user_id;
    this.student_number = data.student_number;
    this.first_name = data.first_name;
    this.last_name = data.last_name;
    this.fullName = \`\${data.first_name} \${data.last_name}\`;
    this.course = data.course;
    this.year_level = data.year_level;
    this.section = data.section;
    this.gender = data.gender;
    this.contact_number = data.contact_number;
    this.address = data.address;
    this.status = data.status;
    this.created_at = data.created_at;
  }
}`,
  "src/models/Subject.js": `export class Subject {
  constructor(data) {
    this.id = data.id;
    this.subject_code = data.subject_code;
    this.subject_name = data.subject_name;
    this.units = data.units;
    this.semester = data.semester;
    this.school_year = data.school_year;
    this.created_at = data.created_at;
  }
}`,
  "src/models/Enrollment.js": `export class Enrollment {
  constructor(data) {
    this.id = data.id;
    this.student_id = data.student_id;
    this.subject_id = data.subject_id;
    this.grade = data.grade;
    this.remarks = data.remarks;
    this.enrolled_at = data.enrolled_at;
    this.student = data.students || null;
    this.subject = data.subjects || null;
  }
}`,
  "src/repositories/StudentRepository.js": `import { SupabaseClient } from '../lib/supabase.js'

export class StudentRepository {
  constructor() {
    this.supabase = SupabaseClient.getInstance()
  }
  async getAll() {
    const { data, error } = await this.supabase.from('students').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return data
  }
  async getById(id) {
    const { data, error } = await this.supabase.from('students').select('*').eq('id', id).single()
    if (error) throw error
    return data
  }
  async getByUserId(userId) {
    const { data, error } = await this.supabase.from('students').select('*').eq('user_id', userId).single()
    if (error) throw error
    return data
  }
  async create(payload) {
    const { data, error } = await this.supabase.from('students').insert([payload]).select()
    if (error) throw error
    return data[0]
  }
  async update(id, payload) {
    const { data, error } = await this.supabase.from('students').update(payload).eq('id', id).select()
    if (error) throw error
    return data[0]
  }
  async delete(id) {
    const { error } = await this.supabase.from('students').delete().eq('id', id)
    if (error) throw error
  }
}`,
  "src/repositories/SubjectRepository.js": `import { SupabaseClient } from '../lib/supabase.js'

export class SubjectRepository {
  constructor() {
    this.supabase = SupabaseClient.getInstance()
  }
  async getAll() {
    const { data, error } = await this.supabase.from('subjects').select('*').order('subject_name')
    if (error) throw error
    return data
  }
  async getById(id) {
    const { data, error } = await this.supabase.from('subjects').select('*').eq('id', id).single()
    if (error) throw error
    return data
  }
  async create(payload) {
    const { data, error } = await this.supabase.from('subjects').insert([payload]).select()
    if (error) throw error
    return data[0]
  }
  async update(id, payload) {
    const { data, error } = await this.supabase.from('subjects').update(payload).eq('id', id).select()
    if (error) throw error
    return data[0]
  }
  async delete(id) {
    const { error } = await this.supabase.from('subjects').delete().eq('id', id)
    if (error) throw error
  }
}`,
  "src/repositories/EnrollmentRepository.js": `import { SupabaseClient } from '../lib/supabase.js'

export class EnrollmentRepository {
  constructor() {
    this.supabase = SupabaseClient.getInstance()
  }
  async getAll() {
    const { data, error } = await this.supabase.from('enrollments').select('*, students(*), subjects(*)').order('enrolled_at', { ascending: false })
    if (error) throw error
    return data
  }
  async getByStudentId(studentId) {
    const { data, error } = await this.supabase.from('enrollments').select('*, subjects(*)').eq('student_id', studentId)
    if (error) throw error
    return data
  }
  async create(payload) {
    const { data, error } = await this.supabase.from('enrollments').insert([payload]).select()
    if (error) throw error
    return data[0]
  }
  async update(id, payload) {
    const { data, error } = await this.supabase.from('enrollments').update(payload).eq('id', id).select()
    if (error) throw error
    return data[0]
  }
  async delete(id) {
    const { error } = await this.supabase.from('enrollments').delete().eq('id', id)
    if (error) throw error
  }
}`,
  "src/services/StudentService.js": `import { StudentRepository } from '../repositories/StudentRepository.js'
import { Student } from '../models/Student.js'

export class StudentService {
  constructor() {
    this.repo = new StudentRepository()
  }
  async getAllStudents() {
    const data = await this.repo.getAll()
    return data.map(s => new Student(s))
  }
  async getStudentById(id) {
    const data = await this.repo.getById(id)
    return new Student(data)
  }
  async getStudentByUserId(userId) {
    const data = await this.repo.getByUserId(userId)
    return new Student(data)
  }
  async createStudent(payload) {
    return await this.repo.create(payload)
  }
  async updateStudent(id, payload) {
    return await this.repo.update(id, payload)
  }
  async deleteStudent(id) {
    return await this.repo.delete(id)
  }
}`,
  "src/services/SubjectService.js": `import { SubjectRepository } from '../repositories/SubjectRepository.js'
import { Subject } from '../models/Subject.js'

export class SubjectService {
  constructor() {
    this.repo = new SubjectRepository()
  }
  async getAllSubjects() {
    const data = await this.repo.getAll()
    return data.map(s => new Subject(s))
  }
  async createSubject(payload) {
    return await this.repo.create(payload)
  }
  async updateSubject(id, payload) {
    return await this.repo.update(id, payload)
  }
  async deleteSubject(id) {
    return await this.repo.delete(id)
  }
}`,
  "src/services/EnrollmentService.js": `import { EnrollmentRepository } from '../repositories/EnrollmentRepository.js'
import { Enrollment } from '../models/Enrollment.js'

export class EnrollmentService {
  constructor() {
    this.repo = new EnrollmentRepository()
  }
  async getAllEnrollments() {
    const data = await this.repo.getAll()
    return data.map(e => new Enrollment(e))
  }
  async getStudentEnrollments(studentId) {
    const data = await this.repo.getByStudentId(studentId)
    return data.map(e => new Enrollment(e))
  }
  async calculateRemarks(grade) {
    if (!grade) return 'in progress'
    return parseFloat(grade) <= 3.0 ? 'passed' : 'failed'
  }
  async enrollStudent(payload) {
    payload.remarks = await this.calculateRemarks(payload.grade)
    return await this.repo.create(payload)
  }
  async updateGrade(id, grade) {
    const remarks = await this.calculateRemarks(grade)
    return await this.repo.update(id, { grade, remarks })
  }
  async removeEnrollment(id) {
    return await this.repo.delete(id)
  }
}`,
  "src/stores/authStore.js": `import { defineStore } from 'pinia'
import { SupabaseClient } from '../lib/supabase.js'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const role = ref(null)
  const supabase = SupabaseClient.getInstance()

  async function login(email, password) {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({ email, password })
    if (authError) throw authError
    
    user.value = authData.user
    
    const { data: userData, error: userError } = await supabase.from('users').select('role').eq('id', user.value.id).single()
    if (!userError && userData) {
      role.value = userData.role
    }
  }

  async function logout() {
    await supabase.auth.signOut()
    user.value = null
    role.value = null
  }

  async function checkSession() {
    const { data } = await supabase.auth.getSession()
    if (data.session) {
      user.value = data.session.user
      const { data: userData } = await supabase.from('users').select('role').eq('id', user.value.id).single()
      if (userData) role.value = userData.role
    }
  }

  return { user, role, login, logout, checkSession }
})`,
  "src/router/index.js": `import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore.js'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import StudentsView from '../views/StudentsView.vue'
import ProfileView from '../views/ProfileView.vue'
import SubjectsView from '../views/SubjectsView.vue'
import EnrollmentsView from '../views/EnrollmentsView.vue'
import SettingsView from '../views/SettingsView.vue'
import StudentDetailView from '../views/StudentDetailView.vue'

const routes = [
  { path: '/login', name: 'Login', component: LoginView },
  { path: '/', redirect: '/dashboard' },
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

export default router`
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
}
console.log("Base files created successfully.");
