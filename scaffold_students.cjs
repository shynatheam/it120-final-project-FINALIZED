const fs = require('fs');
const path = require('path');

const files = {
  "src/components/students/StudentForm.vue": `<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">Student No.</label>
        <input v-model="form.student_number" type="text" required class="input-field" placeholder="e.g. 2021-0001" :disabled="isEdit" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Status</label>
        <select v-model="form.status" required class="input-field">
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="graduated">Graduated</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">First Name</label>
        <input v-model="form.first_name" type="text" required class="input-field" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Last Name</label>
        <input v-model="form.last_name" type="text" required class="input-field" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Course</label>
        <select v-model="form.course" required class="input-field">
          <option value="BSIT">BSIT</option>
          <option value="BSCS">BSCS</option>
          <option value="BSIS">BSIS</option>
          <option value="BSBA">BSBA</option>
          <option value="BSN">BSN</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Year Level</label>
        <select v-model.number="form.year_level" required class="input-field">
          <option :value="1">1st Year</option>
          <option :value="2">2nd Year</option>
          <option :value="3">3rd Year</option>
          <option :value="4">4th Year</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Section</label>
        <input v-model="form.section" type="text" required class="input-field" placeholder="e.g. A" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Gender</label>
        <select v-model="form.gender" required class="input-field">
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Contact Number</label>
        <input v-model="form.contact_number" type="tel" pattern="[0-9]{11}" required class="input-field" placeholder="09xxxxxxxxx" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Auth User ID (optional)</label>
        <input v-model="form.user_id" type="text" class="input-field" placeholder="UUID of user in auth.users" />
      </div>
    </div>
    <div>
      <label class="block text-sm font-medium mb-1">Address</label>
      <textarea v-model="form.address" required rows="2" class="input-field"></textarea>
    </div>
    
    <div class="flex justify-end gap-3 mt-4">
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
      <button type="submit" class="btn-primary" :disabled="loading">{{ isEdit ? 'Update' : 'Add' }} Student</button>
    </div>
  </form>
</template>
<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  student: Object,
  loading: Boolean
})
const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  student_number: '',
  first_name: '',
  last_name: '',
  course: 'BSIT',
  year_level: 1,
  section: '',
  gender: 'Male',
  contact_number: '',
  address: '',
  status: 'active',
  user_id: null
})

const isEdit = !!props.student

watch(() => props.student, (val) => {
  if (val) Object.assign(form, val)
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', { ...form })
}
</script>`,

  "src/components/students/StudentTable.vue": `<template>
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
    <div class="overflow-x-auto bg-white rounded-lg border border-gray-200">
      <table class="w-full text-left border-collapse">
        <thead class="bg-gray-50 border-b">
          <tr>
            <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Student No.</th>
            <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Name</th>
            <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Course/Yr/Sec</th>
            <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Status</th>
            <th class="py-3 px-4 font-semibold text-gray-600 text-smtext-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in paginated" :key="student.id" class="border-b hover:bg-gray-50">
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
      <span class="text-sm text-gray-600">Showing {{ (page - 1) * perPage + 1 }} to {{ Math.min(page * perPage, filtered.length) }} of {{ filtered.length }}</span>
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
</script>`,

  "src/views/StudentsView.vue": `<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">Students</h2>
          <button @click="openAddModal" class="btn-primary flex items-center gap-2">
            <Plus class="w-4 h-4"/> Add Student
          </button>
        </div>

        <div v-if="loading && !students.length" class="flex justify-center p-12">
          <Loader2 class="w-8 h-8 animate-spin text-primary" />
        </div>
        
        <StudentTable v-else :students="students" @edit="openEditModal" @delete="promptDelete" />

        <Modal :isOpen="isModalOpen" :title="editingStudent ? 'Edit Student' : 'Add Student'" @close="isModalOpen = false">
          <StudentForm :student="editingStudent" :loading="loading" @submit="handleSave" @cancel="isModalOpen = false" />
        </Modal>

        <ConfirmDialog :isOpen="isConfirmOpen" title="Delete Student" :message="\`Are you sure you want to delete \${deletingStudent?.fullName}? This cannot be undone.\`" @confirm="handleDelete" @cancel="isConfirmOpen = false" />

        <Toast ref="toast" />
      </div>
    </main>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import TopBar from '@/components/layout/TopBar.vue'
import Modal from '@/components/ui/Modal.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'
import Toast from '@/components/ui/Toast.vue'
import StudentTable from '@/components/students/StudentTable.vue'
import StudentForm from '@/components/students/StudentForm.vue'
import { Plus, Loader2 } from 'lucide-vue-next'
import { useStudents } from '@/composables/useStudents'

const { students, loading, fetchStudents, addStudent, updateStudent, removeStudent } = useStudents()

const isModalOpen = ref(false)
const isConfirmOpen = ref(false)
const editingStudent = ref(null)
const deletingStudent = ref(null)
const toast = ref(null)

onMounted(fetchStudents)

const openAddModal = () => {
  editingStudent.value = null
  isModalOpen.value = true
}

const openEditModal = (student) => {
  editingStudent.value = student
  isModalOpen.value = true
}

const promptDelete = (student) => {
  deletingStudent.value = student
  isConfirmOpen.value = true
}

const handleSave = async (data) => {
  try {
    if (editingStudent.value) await updateStudent(editingStudent.value.id, data)
    else await addStudent(data)
    isModalOpen.value = false
    toast.value.display('Saved successfully!')
  } catch (e) {
    toast.value.display(e.message, 'error')
  }
}

const handleDelete = async () => {
  try {
    await removeStudent(deletingStudent.value.id)
    isConfirmOpen.value = false
    toast.value.display('Deleted successfully!')
  } catch (e) {
    toast.value.display(e.message, 'error')
  }
}
</script>`,

  "src/views/StudentDetailView.vue": `<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6" v-if="student">
        <button @click="$router.push('/students')" class="flex items-center gap-2 text-primary hover:underline mb-4">
          <ArrowLeft class="w-4 h-4"/> Back to Students
        </button>

        <div class="bg-white rounded-lg shadow border border-gray-100 p-6 mb-6">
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

        <div class="bg-white rounded-lg shadow border border-gray-100 p-6">
          <h3 class="text-lg font-semibold mb-4">Enrolled Subjects</h3>
          <table class="w-full text-left border-collapse border">
            <thead class="bg-gray-50 border-b">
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
</script>`
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
}
console.log("Students components and views created.");
