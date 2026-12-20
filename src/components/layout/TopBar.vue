<template>
  <header class="bg-white dark:bg-gray-900 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 dark:border-gray-800 h-16 flex items-center justify-between px-6 transition-colors duration-200">
    <h1 class="text-xl font-semibold text-gray-800 dark:text-gray-100 dark:text-gray-100">{{ title }}</h1>
    
    <div class="flex items-center gap-6">
      <button @click="toggleTheme" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 dark:text-gray-300">
        <Sun v-if="isDark" class="w-5 h-5" />
        <Moon v-else class="w-5 h-5" />
      </button>

      <button @click="handleLogout" class="flex items-center gap-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition-colors">
        <LogOut class="w-5 h-5" /> Logout
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { LogOut, Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const { isDark, toggleTheme } = useTheme()

const title = computed(() => route.name)

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>