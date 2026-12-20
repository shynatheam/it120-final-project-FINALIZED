<template>
  <div>
    <div class="flex flex-col md:flex-row gap-4 mb-4 justify-between items-center">
      <input v-model="search" type="text" placeholder="Search name or ID..." class="input-field max-w-sm" />
      <div class="flex gap-2">
        <select v-model="filters.course" class="input-field py-1">
          <option value="">All Courses</option>
          <option value="BSIT">BSIT</option>
          <option value="BSCS">BSCS</option>
          <option value="BSIS">BSIS</option>
          <option value="BSBA">BSBA</option>
          <option value="BSN">BSN</option>
        </select>
        <select v-model="filters.status" class="input-field py-1">
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="graduated">Graduated</option>
        </select>
      </div>
    </div>
    <div class="overflow-x-auto bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
      <table class="w-full text-left border-collapse">
        <thead class="bg-gray-50 dark:bg-gray-950 border-b">
          <tr>
            <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Student No.</th>
            <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Name</th>
            <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Course/Yr/Sec</th>
            <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Status</th>
            <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-smtext-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in paginated" :key="student.id" class="border-b hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950">
            <td class="py-3 px-4">{{ student.student_number }}</td>
            <td class="py-3 px-4">{{ student.fullName }}</td>
            <td class="py-3 px-4">{{ student.course }} {{ student.year_level }}{{ student.section }}</td>
            <td class="py-3 px-4 capitalize">
              <span :class="student.status === 'active' ? 'text-green-700 bg-green-100' : 'text-gray-700 bg-gray-100'" class="px-2 py-1 rounded text-xs">{{ student.status }}</span>
            </td>
            <td class="py-3 px-4 flex gap-2 justify-end">
              <router-link :to="'/students/' + student.id" class="p-1 text-blue-600 hover:bg-blue-50 rounded"><Eye class="w-4 h-4"/></router-link>
              <button @click="$emit('edit', student)" class="p-1 text-green-600 hover:bg-green-50 rounded"><Edit class="w-4 h-4"/></button>
              <button @click="$emit('delete', student)" class="p-1 text-red-600 hover:bg-red-50 rounded"><Trash class="w-4 h-4"/></button>
            </td>
          </tr>
          <tr v-if="paginated.length === 0">
            <td colspan="5" class="py-8 text-center text-gray-500">No students found.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex justify-between items-center mt-4">
      <span class="text-sm text-gray-600 dark:text-gray-400">Showing {{ (page - 1) * perPage + 1 }} to {{ Math.min(page * perPage, filtered.length) }} of {{ filtered.length }}</span>
      <div class="flex gap-1">
        <button @click="page--" :disabled="page === 1" class="px-3 py-1 border rounded disabled:opacity-50 text-sm">Prev</button>
        <button @click="page++" :disabled="page >= totalPages" class="px-3 py-1 border rounded disabled:opacity-50 text-sm">Next</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import { Edit, Trash, Eye } from 'lucide-vue-next'

const props = defineProps(['students'])
defineEmits(['edit', 'delete'])

const search = ref('')
const filters = ref({ course: '', status: '' })
const page = ref(1)
const perPage = 10

const filtered = computed(() => {
  return props.students.filter(s => {
    const matchSearch = s.fullName.toLowerCase().includes(search.value.toLowerCase()) || s.student_number.includes(search.value)
    const matchCourse = filters.value.course ? s.course === filters.value.course : true
    const matchStatus = filters.value.status ? s.status === filters.value.status : true
    return matchSearch && matchCourse && matchStatus
  })
})

const totalPages = computed(() => Math.ceil(filtered.value.length / perPage))

const paginated = computed(() => {
  const start = (page.value - 1) * perPage
  return filtered.value.slice(start, start + perPage)
})
</script>