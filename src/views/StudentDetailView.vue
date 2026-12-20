<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6" v-if="student">
        <button @click="$router.push('/students')" class="flex items-center gap-2 text-primary hover:underline mb-4">
          <ArrowLeft class="w-4 h-4"/> Back to Students
        </button>

        <div class="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-100 dark:border-gray-800 p-6 mb-6">
          <h2 class="text-2xl font-bold mb-4">Profile: {{ student.fullName }}</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <p><span class="text-gray-500 font-medium">Student No:</span> {{ student.student_number }}</p>
            <p><span class="text-gray-500 font-medium">Course:</span> {{ student.course }} - {{ student.year_level }}{{ student.section }}</p>
            <p><span class="text-gray-500 font-medium">Gender:</span> {{ student.gender }}</p>
            <p><span class="text-gray-500 font-medium">Contact:</span> {{ student.contact_number }}</p>
            <p><span class="text-gray-500 font-medium">Status:</span> {{ student.status }}</p>
            <p class="md:col-span-2"><span class="text-gray-500 font-medium">Address:</span> {{ student.address }}</p>
          </div>
        </div>

        <div class="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-100 dark:border-gray-800 p-6">
          <h3 class="text-lg font-semibold mb-4">Enrolled Subjects</h3>
          <table class="w-full text-left border-collapse border">
            <thead class="bg-gray-50 dark:bg-gray-950 border-b">
              <tr>
                <th class="p-2 border">Subject Code</th>
                <th class="p-2 border">Description</th>
                <th class="p-2 border text-center">Grade</th>
                <th class="p-2 border">Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="e in enrollments" :key="e.id" class="border-b">
                <td class="p-2 border">{{ e.subject?.subject_code }}</td>
                <td class="p-2 border">{{ e.subject?.subject_name }}</td>
                <td class="p-2 border text-center font-bold">{{ e.grade || '-' }}</td>
                <td class="p-2 border capitalize">{{ e.remarks }}</td>
              </tr>
              <tr v-if="!enrollments.length">
                <td colspan="4" class="p-4 text-center text-gray-500">No subjects encoded.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div v-else class="flex-1 flex items-center justify-center">
        <Loader2 class="w-8 h-8 animate-spin text-primary" />
      </div>
    </main>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '@/components/layout/Sidebar.vue'
import TopBar from '@/components/layout/TopBar.vue'
import { ArrowLeft, Loader2 } from 'lucide-vue-next'
import { useStudents } from '@/composables/useStudents'
import { useEnrollments } from '@/composables/useEnrollments'
import { StudentService } from '@/services/StudentService'

const route = useRoute()
const student = ref(null)
const enrollments = ref([])

onMounted(async () => {
  const service = new StudentService()
  student.value = await service.getStudentById(route.params.id)
  
  const { fetchStudentEnrollments } = useEnrollments()
  enrollments.value = await fetchStudentEnrollments(route.params.id)
})
</script>