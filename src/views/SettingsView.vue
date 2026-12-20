<template>
  <div class="flex h-screen bg-gray-50 dark:bg-gray-950">
    <Sidebar />
    <main class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <div class="flex-1 overflow-y-auto p-6 max-w-lg">
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow border border-gray-100 dark:border-gray-800 p-6">
          <h2 class="text-xl font-bold mb-6">Account Settings</h2>
          <form @submit.prevent="updatePassword" class="space-y-4">
            <div>
              <label class="block text-sm font-medium mb-1">New Password</label>
              <input v-model="password" type="password" required class="input-field" placeholder="••••••••" />
            </div>
            <button type="submit" class="btn-primary" :disabled="loading">Update Password</button>
          </form>
          <div v-if="msg" class="mt-4 p-3 bg-green-50 text-green-700 text-sm rounded">{{ msg }}</div>
          <div v-if="err" class="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded">{{ err }}</div>
        </div>
      </div>
    </main>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import TopBar from '@/components/layout/TopBar.vue'
import { SupabaseClient } from '@/lib/supabase'

const password = ref('')
const loading = ref(false)
const msg = ref('')
const err = ref('')

const updatePassword = async () => {
  loading.value = true
  msg.value = ''; err.value = ''
  const supabase = SupabaseClient.getInstance()
  const { error } = await supabase.auth.updateUser({ password: password.value })
  if (error) err.value = error.message
  else { msg.value = 'Password updated successfully'; password.value = '' }
  loading.value = false
}
</script>