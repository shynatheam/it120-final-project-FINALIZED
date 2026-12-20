<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-100">Subjects</h2>
          <button @click="openAddModal" class="btn-primary flex items-center gap-2">
            <Plus class="w-4 h-4"/> Add Subject
          </button>
        </div>

        <div class="mb-4">
          <input v-model="search" type="text" placeholder="Search subject code or name..." class="input-field max-w-sm" />
        </div>

        <div class="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead class="bg-gray-50 dark:bg-gray-950 border-b">
              <tr>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Code</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Name</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Units</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Sem / SY</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="subject in filtered" :key="subject.id" class="border-b hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950">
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
</script>