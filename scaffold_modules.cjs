const fs = require('fs');
const path = require('path');

const files = {
  "src/components/subjects/SubjectForm.vue": `<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div>
      <label class="block text-sm font-medium mb-1">Subject Code</label>
      <input v-model="form.subject_code" type="text" required class="input-field" placeholder="e.g. IT106" :disabled="isEdit" />
    </div>
    <div>
      <label class="block text-sm font-medium mb-1">Subject Name</label>
      <input v-model="form.subject_name" type="text" required class="input-field" placeholder="e.g. Web Development" />
    </div>
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">Units</label>
        <input v-model.number="form.units" type="number" required min="1" max="6" class="input-field" />
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Semester</label>
        <select v-model="form.semester" required class="input-field">
          <option value="1st">1st</option>
          <option value="2nd">2nd</option>
          <option value="Summer">Summer</option>
        </select>
      </div>
    </div>
    <div>
      <label class="block text-sm font-medium mb-1">School Year</label>
      <input v-model="form.school_year" type="text" required class="input-field" placeholder="e.g. 2025-2026" />
    </div>
    
    <div class="flex justify-end gap-3 mt-4">
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
      <button type="submit" class="btn-primary" :disabled="loading">{{ isEdit ? 'Update' : 'Add' }} Subject</button>
    </div>
  </form>
</template>
<script setup>
import { reactive, watch } from 'vue'

const props = defineProps(['subject', 'loading'])
const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  subject_code: '',
  subject_name: '',
  units: 3,
  semester: '1st',
  school_year: ''
})

const isEdit = !!props.subject

watch(() => props.subject, (val) => {
  if (val) Object.assign(form, val)
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', { ...form })
}
</script>`,

  "src/views/SubjectsView.vue": `<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">Subjects</h2>
          <button @click="openAddModal" class="btn-primary flex items-center gap-2">
            <Plus class="w-4 h-4"/> Add Subject
          </button>
        </div>

        <div class="mb-4">
          <input v-model="search" type="text" placeholder="Search subject code or name..." class="input-field max-w-sm" />
        </div>

        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead class="bg-gray-50 border-b">
              <tr>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Code</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Name</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Units</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Sem / SY</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="subject in filtered" :key="subject.id" class="border-b hover:bg-gray-50">
                <td class="py-3 px-4 font-medium">{{ subject.subject_code }}</td>
                <td class="py-3 px-4">{{ subject.subject_name }}</td>
                <td class="py-3 px-4">{{ subject.units }}</td>
                <td class="py-3 px-4">{{ subject.semester }} - {{ subject.school_year }}</td>
                <td class="py-3 px-4 flex justify-end gap-2">
                  <button @click="openEditModal(subject)" class="p-1 text-green-600 hover:bg-green-50 rounded"><Edit class="w-4 h-4"/></button>
                  <button @click="promptDelete(subject)" class="p-1 text-red-600 hover:bg-red-50 rounded"><Trash class="w-4 h-4"/></button>
                </td>
              </tr>
              <tr v-if="filtered.length === 0">
                <td colspan="5" class="py-8 text-center text-gray-500">No subjects found.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Modal :isOpen="isModalOpen" :title="editingSubject ? 'Edit Subject' : 'Add Subject'" @close="isModalOpen = false">
          <SubjectForm :subject="editingSubject" :loading="loading" @submit="handleSave" @cancel="isModalOpen = false" />
        </Modal>

        <ConfirmDialog :isOpen="isConfirmOpen" title="Delete Subject" message="Are you sure you want to delete this subject?" @confirm="handleDelete" @cancel="isConfirmOpen = false" />
        
        <Toast ref="toast" />
      </div>
    </main>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import TopBar from '@/components/layout/TopBar.vue'
import Modal from '@/components/ui/Modal.vue'
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue'
import Toast from '@/components/ui/Toast.vue'
import SubjectForm from '@/components/subjects/SubjectForm.vue'
import { Plus, Edit, Trash } from 'lucide-vue-next'
import { useSubjects } from '@/composables/useSubjects'

const { subjects, loading, fetchSubjects, addSubject, updateSubject, removeSubject } = useSubjects()
const search = ref('')

const isModalOpen = ref(false)
const isConfirmOpen = ref(false)
const editingSubject = ref(null)
const deletingSubject = ref(null)
const toast = ref(null)

onMounted(fetchSubjects)

const filtered = computed(() => {
  return subjects.value.filter(s => 
    s.subject_code.toLowerCase().includes(search.value.toLowerCase()) || 
    s.subject_name.toLowerCase().includes(search.value.toLowerCase())
  )
})

const openAddModal = () => { editingSubject.value = null; isModalOpen.value = true }
const openEditModal = (s) => { editingSubject.value = s; isModalOpen.value = true }
const promptDelete = (s) => { deletingSubject.value = s; isConfirmOpen.value = true }

const handleSave = async (data) => {
  try {
    if (editingSubject.value) await updateSubject(editingSubject.value.id, data)
    else await addSubject(data)
    isModalOpen.value = false
    toast.value.display('Saved successfully!')
  } catch (e) { toast.value.display(e.message, 'error') }
}

const handleDelete = async () => {
  try {
    await removeSubject(deletingSubject.value.id)
    isConfirmOpen.value = false
    toast.value.display('Deleted successfully!')
  } catch (e) { toast.value.display(e.message, 'error') }
}
</script>`,

  "src/components/enrollments/EnrollmentForm.vue": `<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div v-if="!isEdit">
      <label class="block text-sm font-medium mb-1">Student</label>
      <select v-model="form.student_id" required class="input-field">
        <option value="" disabled>Select Student</option>
        <option v-for="s in students" :key="s.id" :value="s.id">{{ s.student_number }} - {{ s.fullName }}</option>
      </select>
    </div>
    <div v-if="!isEdit">
      <label class="block text-sm font-medium mb-1">Subject</label>
      <select v-model="form.subject_id" required class="input-field">
        <option value="" disabled>Select Subject</option>
        <option v-for="subj in subjects" :key="subj.id" :value="subj.id">{{ subj.subject_code }} - {{ subj.subject_name }}</option>
      </select>
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Grade (1.0 to 5.0)</label>
      <input v-model="form.grade" type="number" step="0.1" min="1.0" max="5.0" class="input-field" placeholder="Leave empty if in progress" />
    </div>
    
    <div class="flex justify-end gap-3 mt-4">
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 border rounded-md hover:bg-gray-50">Cancel</button>
      <button type="submit" class="btn-primary" :disabled="loading">{{ isEdit ? 'Update Grade' : 'Enroll' }}</button>
    </div>
  </form>
</template>
<script setup>
import { reactive, watch, onMounted } from 'vue'
import { useStudents } from '@/composables/useStudents'
import { useSubjects } from '@/composables/useSubjects'

const props = defineProps(['enrollment', 'loading'])
const emit = defineEmits(['submit', 'cancel'])

const { students, fetchStudents } = useStudents()
const { subjects, fetchSubjects } = useSubjects()

const form = reactive({
  student_id: '',
  subject_id: '',
  grade: ''
})

const isEdit = !!props.enrollment

onMounted(() => {
  fetchStudents()
  fetchSubjects()
})

watch(() => props.enrollment, (val) => {
  if (val) Object.assign(form, val)
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', { ...form })
}
</script>`,

  "src/views/EnrollmentsView.vue": `<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">Enrollments</h2>
          <button @click="openAddModal" class="btn-primary flex items-center gap-2">
            <Plus class="w-4 h-4"/> Enroll Student
          </button>
        </div>

        <div class="bg-white rounded-lg shadow border border-gray-200 overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead class="bg-gray-50 border-b">
              <tr>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Student</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Subject</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm text-center">Grade</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm">Remarks</th>
                <th class="py-3 px-4 font-semibold text-gray-600 text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="e in enrollments" :key="e.id" class="border-b hover:bg-gray-50">
                <td class="py-3 px-4">{{ e.student?.fullName }} <br><span class="text-xs text-gray-500">{{ e.student?.student_number }}</span></td>
                <td class="py-3 px-4">{{ e.subject?.subject_name }} <br><span class="text-xs text-gray-500">{{ e.subject?.subject_code }}</span></td>
                <td class="py-3 px-4 text-center font-bold">{{ e.grade || '-' }}</td>
                <td class="py-3 px-4 capitalize">
                  <span :class="{'text-green-600': e.remarks === 'passed', 'text-red-600': e.remarks === 'failed'}" class="text-sm font-medium">{{ e.remarks }}</span>
                </td>
                <td class="py-3 px-4 flex justify-end gap-2">
                  <button @click="openEditModal(e)" class="p-1 text-green-600 hover:bg-green-50 rounded"><Edit class="w-4 h-4"/></button>
                  <button @click="promptDelete(e)" class="p-1 text-red-600 hover:bg-red-50 rounded"><Trash class="w-4 h-4"/></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Modal :isOpen="isModalOpen" :title="editing ? 'Encode Grade' : 'Enroll Student'" @close="isModalOpen = false">
          <EnrollmentForm :enrollment="editing" :loading="loading" @submit="handleSave" @cancel="isModalOpen = false" />
        </Modal>

        <ConfirmDialog :isOpen="isConfirmOpen" title="Drop Enrollment" message="Remove this student from this subject?" @confirm="handleDelete" @cancel="isConfirmOpen = false" />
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
import EnrollmentForm from '@/components/enrollments/EnrollmentForm.vue'
import { Plus, Edit, Trash } from 'lucide-vue-next'
import { useEnrollments } from '@/composables/useEnrollments'

const { enrollments, loading, fetchEnrollments, enroll, editGrade, dropEnrollment } = useEnrollments()

const isModalOpen = ref(false)
const isConfirmOpen = ref(false)
const editing = ref(null)
const deleting = ref(null)
const toast = ref(null)

onMounted(fetchEnrollments)

const openAddModal = () => { editing.value = null; isModalOpen.value = true }
const openEditModal = (e) => { editing.value = e; isModalOpen.value = true }
const promptDelete = (e) => { deleting.value = e; isConfirmOpen.value = true }

const handleSave = async (data) => {
  try {
    if (editing.value) await editGrade(editing.value.id, data.grade)
    else await enroll(data)
    isModalOpen.value = false
    toast.value.display('Saved successfully!')
  } catch (e) { toast.value.display(e.message, 'error') }
}
const handleDelete = async () => {
  try {
    await dropEnrollment(deleting.value.id)
    isConfirmOpen.value = false
    toast.value.display('Dropped successfully!')
  } catch (e) { toast.value.display(e.message, 'error') }
}
</script>`,

  "src/views/ProfileView.vue": `<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div v-if="student">
          <div class="bg-white rounded-lg shadow border border-gray-100 p-6 mb-6">
            <h2 class="text-2xl font-bold mb-4">My Profile</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <p><span class="text-gray-500 font-medium">Name:</span> {{ student.fullName }}</p>
              <p><span class="text-gray-500 font-medium">Student No:</span> {{ student.student_number }}</p>
              <p><span class="text-gray-500 font-medium">Course:</span> {{ student.course }} - {{ student.year_level }}{{ student.section }}</p>
              <p><span class="text-gray-500 font-medium">Status:</span> <span class="capitalize">{{ student.status }}</span></p>
            </div>
          </div>
          <div class="bg-white rounded-lg shadow border border-gray-100 p-6">
            <h3 class="text-lg font-semibold mb-4">My Grades</h3>
            <table class="w-full text-left border-collapse border">
              <thead class="bg-gray-50 border-b">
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
</script>`,

  "src/views/SettingsView.vue": `<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6 max-w-lg">
        <div class="bg-white rounded-lg shadow border border-gray-100 p-6">
          <h2 class="text-xl font-bold mb-6">Account Settings</h2>
          <form @submit.prevent="updatePassword" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1">New Password</label>
              <input v-model="password" type="password" required class="input-field" placeholder="••••••••" />
            </div>
            <button type="submit" class="btn-primary" :disabled="loading">Update Password</button>
          </form>
          <div v-if="msg" class="mt-4 p-3 bg-green-50 text-green-700 text-sm rounded">{{ msg }}</div>
          <div v-if="err" class="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded">{{ err }}</div>
        </div>
      </div>
    </main>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import TopBar from '@/components/layout/TopBar.vue'
import { SupabaseClient } from '@/lib/supabase'

const password = ref('')
const loading = ref(false)
const msg = ref('')
const err = ref('')

const updatePassword = async () => {
  loading.value = true
  msg.value = ''; err.value = ''
  const supabase = SupabaseClient.getInstance()
  const { error } = await supabase.auth.updateUser({ password: password.value })
  if (error) err.value = error.message
  else { msg.value = 'Password updated successfully'; password.value = '' }
  loading.value = false
}
</script>`
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
}
console.log("Modules created.");
