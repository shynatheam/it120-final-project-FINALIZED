<template>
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
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950">Cancel</button>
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
</script>