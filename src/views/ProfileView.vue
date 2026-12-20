<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div v-if="student">
          <div class="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-100 dark:border-gray-800 p-6 mb-6">
            <h2 class="text-2xl font-bold mb-4">My Profile</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <p><span class="text-gray-500 font-medium">Name:</span> {{ student.fullName }}</p>
              <p><span class="text-gray-500 font-medium">Student No:</span> {{ student.student_number }}</p>
              <p><span class="text-gray-500 font-medium">Course:</span> {{ student.course }} - {{ student.year_level }}{{ student.section }}</p>
              <p><span class="text-gray-500 font-medium">Status:</span> <span class="capitalize">{{ student.status }}</span></p>
            </div>
          </div>
          <div class="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-100 dark:border-gray-800 p-6">
            <h3 class="text-lg font-semibold mb-4">My Grades</h3>
            <table class="w-full text-left border-collapse border">
              <thead class="bg-gray-50 dark:bg-gray-950 border-b">
                <tr>
                  <th class="p-2 border">Subject</th>
                  <th class="p-2 border text-center">Units</th>
                  <th class="p-2 border text-center">Grade</th>
                  <th class="p-2 border">Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="e in enrollments" :key="e.id" class="border-b">
                  <td class="p-2 border">{{ e.subject?.subject_code }} - {{ e.subject?.subject_name }}</td>
                  <td class="p-2 border text-center">{{ e.subject?.units }}</td>
                  <td class="p-2 border text-center font-bold">{{ e.grade || 'N/A' }}</td>
                  <td class="p-2 border capitalize">{{ e.remarks }}</td>
                </tr>
                <tr v-if="!enrollments.length">
                  <td colspan="4" class="p-4 text-center text-gray-500">No enrolled subjects.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div v-else class="text-center text-gray-500 mt-10">
          Loading profile...
        </div>
      </div>
    </main>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import TopBar from '@/components/layout/TopBar.vue'
import { useAuthStore } from '@/stores/authStore'
import { StudentService } from '@/services/StudentService'
import { EnrollmentService } from '@/services/EnrollmentService'

const student = ref(null)
const enrollments = ref([])
const authStore = useAuthStore()

onMounted(async () => {
  if (authStore.user) {
    const sService = new StudentService()
    try {
      student.value = await sService.getStudentByUserId(authStore.user.id)
      const eService = new EnrollmentService()
      enrollments.value = await eService.getStudentEnrollments(student.value.id)
    } catch(e) {
      console.error(e)
    }
  }
})
</script>