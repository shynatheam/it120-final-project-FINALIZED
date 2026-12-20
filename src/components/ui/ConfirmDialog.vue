<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
    <div class="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-sm mx-auto p-6 text-center shadow-red-900/10">
      <div class="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4 text-red-600">
        <AlertTriangle class="w-6 h-6" />
      </div>
      <h3 class="text-lg font-semibold mb-2">{{ title }}</h3>
      <p class="text-gray-500 mb-6">{{ message }}</p>
      <div class="flex justify-center gap-3">
        <button @click="$emit('cancel')" class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-950 transition">Cancel</button>
        <button @click="$emit('confirm')" class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition">Confirm Delete</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { AlertTriangle } from 'lucide-vue-next'
defineProps(['isOpen', 'title', 'message'])
defineEmits(['confirm', 'cancel'])
</script>