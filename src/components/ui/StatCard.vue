<template>
  <div class="bg-white dark:bg-gray-900 p-6 rounded-lg shadow min-w-[200px] flex items-center gap-4 border border-gray-100 dark:border-gray-800">
    <div class="p-3 bg-blue-50 text-primary rounded-full">
      <component :is="icon" class="w-8 h-8" />
    </div>
    <div>
      <p class="text-sm text-gray-500 font-medium">{{ title }}</p>
      <h3 class="text-2xl font-bold text-gray-900">{{ value }}</h3>
    </div>
  </div>
</template>
<script setup>
defineProps({
  title: String,
  value: [String, Number],
  icon: Object
})
</script>