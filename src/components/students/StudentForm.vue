<template>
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
      <button type="button" @click="$emit('cancel')" class="px-4 py-2 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950">Cancel</button>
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
  const payload = {
    ...form,
    user_id: form.user_id?.trim() || null
  }

  emit('submit', payload)
}
</script>