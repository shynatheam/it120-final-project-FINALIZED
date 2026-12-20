<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
    <div class="bg-white dark:bg-gray-900 rounded-lg shadow-xl w-full max-w-md mx-auto max-h-[90vh] flex flex-col">
      <div class="flex items-center justify-between p-4 border-b">
        <h3 class="text-lg font-semibold">{{ title }}</h3>
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <X class="w-5 h-5" />
        </button>
      </div>
      <div class="p-4 overflow-y-auto">
        <slot></slot>
      </div>
    </div>
  </div>
</template>
<script setup>
import { X } from 'lucide-vue-next'
defineProps(['isOpen', 'title'])
defineEmits(['close'])
</script>