<template>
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
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950">Cancel</button>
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
  const payload = {
    ...form,
    grade: form.grade === '' || form.grade === null
      ? null
      : Number(form.grade)
  }

  emit('submit', payload)
}
</script>