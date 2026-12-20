<template>
  <div v-if="show" class="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-md shadow-lg text-white" :class="type === 'success' ? 'bg-green-600' : 'bg-red-600'">
    <CheckCircle v-if="type === 'success'" class="w-5 h-5" />
    <XCircle v-else class="w-5 h-5" />
    <span>{{ message }}</span>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { CheckCircle, XCircle } from 'lucide-vue-next'

const show = ref(false)
const message = ref('')
const type = ref('success')

const display = (msg, msgType = 'success', duration = 3000) => {
  message.value = msg
  type.value = msgType
  show.value = true
  setTimeout(() => { show.value = false }, duration)
}

defineExpose({ display })
</script>