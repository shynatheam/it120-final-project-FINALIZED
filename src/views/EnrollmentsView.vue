<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-100">Enrollments</h2>
          <button @click="openAddModal" class="btn-primary flex items-center gap-2">
            <Plus class="w-4 h-4"/> Enroll Student
          </button>
        </div>

        <div class="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead class="bg-gray-50 dark:bg-gray-950 border-b">
              <tr>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Student</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Subject</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm text-center">Grade</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm">Remarks</th>
                <th class="py-3 px-4 font-semibold text-gray-600 dark:text-gray-400 text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="e in enrollments" :key="e.id" class="border-b hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950">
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
</script>