<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-100">Students</h2>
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

        <ConfirmDialog :isOpen="isConfirmOpen" title="Delete Student" :message="`Are you sure you want to delete ${deletingStudent?.fullName}? This cannot be undone.`" @confirm="handleDelete" @cancel="isConfirmOpen = false" />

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
</script>