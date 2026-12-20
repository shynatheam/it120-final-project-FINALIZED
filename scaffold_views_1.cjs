const fs = require('fs');
const path = require('path');

const files = {
  "src/views/LoginView.vue": `<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 p-4">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <div class="flex flex-col items-center mb-8">
        <div class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mb-4">
          <GraduationCap class="w-6 h-6" />
        </div>
        <h2 class="text-2xl font-bold text-gray-900">Student Management</h2>
        <p class="text-gray-500 mt-1">Sign in to your account</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div v-if="error" class="p-3 bg-red-50 text-red-700 rounded-md text-sm flex items-center gap-2">
          <AlertCircle class="w-4 h-4" /> {{ error }}
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input v-model="email" type="email" required class="input-field" placeholder="admin@example.com" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input v-model="password" type="password" required class="input-field" placeholder="••••••••" />
        </div>
        <button type="submit" :disabled="loading" class="btn-primary w-full flex justify-center items-center gap-2">
          <Loader2 v-if="loading" class="w-5 h-5 animate-spin" />
          <span v-else>Sign In</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { GraduationCap, AlertCircle, Loader2 } from 'lucide-vue-next'

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const router = useRouter()
const authStore = useAuthStore()

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  try {
    await authStore.login(email.value, password.value)
    router.push(authStore.role === 'admin' ? '/dashboard' : '/profile')
  } catch (err) {
    error.value = err.message || 'Invalid login credentials'
  } finally {
    loading.value = false
  }
}
</script>`,

  "src/views/DashboardView.vue": `<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Students" :value="stats.students" :icon="Users" />
          <StatCard title="Active Students" :value="stats.active" :icon="UserCheck" />
          <StatCard title="Total Subjects" :value="stats.subjects" :icon="BookOpen" />
          <StatCard title="Enrollments" :value="stats.enrollments" :icon="ClipboardList" />
        </div>

        <div class="bg-white rounded-lg shadow border border-gray-100 p-6">
          <h2 class="text-lg font-semibold text-gray-800 mb-4">Recent Students</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-gray-50 text-gray-600 text-sm border-y">
                  <th class="py-3 px-4 font-semibold">Student No.</th>
                  <th class="py-3 px-4 font-semibold">Name</th>
                  <th class="py-3 px-4 font-semibold">Course</th>
                  <th class="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="student in recentStudents" :key="student.id" class="border-b hover:bg-gray-50">
                  <td class="py-3 px-4">{{ student.student_number }}</td>
                  <td class="py-3 px-4">{{ student.fullName }}</td>
                  <td class="py-3 px-4">{{ student.course }} - {{ student.year_level }}{{ student.section }}</td>
                  <td class="py-3 px-4">
                    <span :class="{'text-green-600 bg-green-100': student.status === 'active', 'text-gray-600 bg-gray-100': student.status !== 'active'}" class="px-2 py-1 rounded text-xs capitalize">
                      {{ student.status }}
                    </span>
                  </td>
                </tr>
                <tr v-if="recentStudents.length === 0">
                  <td colspan="4" class="py-8 text-center text-gray-500">No students found.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import TopBar from '@/components/layout/TopBar.vue'
import StatCard from '@/components/ui/StatCard.vue'
import { useStudents } from '@/composables/useStudents'
import { useSubjects } from '@/composables/useSubjects'
import { useEnrollments } from '@/composables/useEnrollments'
import { Users, UserCheck, BookOpen, ClipboardList } from 'lucide-vue-next'

const { students, fetchStudents } = useStudents()
const { subjects, fetchSubjects } = useSubjects()
const { enrollments, fetchEnrollments } = useEnrollments()

const stats = ref({ students: 0, active: 0, subjects: 0, enrollments: 0 })
const recentStudents = ref([])

onMounted(async () => {
  await Promise.all([fetchStudents(), fetchSubjects(), fetchEnrollments()])
  stats.value.students = students.value.length
  stats.value.active = students.value.filter(s => s.status === 'active').length
  stats.value.subjects = subjects.value.length
  stats.value.enrollments = enrollments.value.length
  
  recentStudents.value = students.value.slice(0, 5)
})
</script>`
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
}
console.log("Views part 1 created.");
