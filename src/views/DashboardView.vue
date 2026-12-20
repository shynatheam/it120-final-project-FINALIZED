<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-950 dark:bg-gray-950">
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

        <div class="bg-white dark:bg-gray-900 dark:bg-gray-900 rounded-lg shadow border border-gray-100 dark:border-gray-800 dark:border-gray-800 p-6">
          <h2 class="text-lg font-semibold text-gray-800 dark:text-gray-100 dark:text-gray-100 mb-4">Recent Students</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-gray-50 dark:bg-gray-950 dark:bg-gray-950 text-gray-600 dark:text-gray-400 dark:text-gray-400 text-sm border-y">
                  <th class="py-3 px-4 font-semibold">Student No.</th>
                  <th class="py-3 px-4 font-semibold">Name</th>
                  <th class="py-3 px-4 font-semibold">Course</th>
                  <th class="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="student in recentStudents" :key="student.id" class="border-b hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950 dark:hover:bg-gray-800 dark:bg-gray-950">
                  <td class="py-3 px-4">{{ student.student_number }}</td>
                  <td class="py-3 px-4">{{ student.fullName }}</td>
                  <td class="py-3 px-4">{{ student.course }} - {{ student.year_level }}{{ student.section }}</td>
                  <td class="py-3 px-4">
                    <span :class="{'text-green-600 bg-green-100': student.status === 'active', 'text-gray-600 dark:text-gray-400 dark:text-gray-400 bg-gray-100': student.status !== 'active'}" class="px-2 py-1 rounded text-xs capitalize">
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
</script>