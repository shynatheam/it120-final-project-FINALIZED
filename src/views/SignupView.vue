<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
    <div class="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-md w-full max-w-md">
      <div class="flex flex-col items-center mb-8">
        <div class="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mb-4">
          <GraduationCap class="w-6 h-6" />
        </div>
        <h2 class="text-2xl font-bold text-gray-900">Student Management</h2>
        <p class="text-gray-500 mt-1">Create an admin account</p>
      </div>

      <form @submit.prevent="handleSignup" class="space-y-4">
        <div v-if="error" class="p-3 bg-red-50 text-red-700 rounded-md text-sm flex items-center gap-2">
          <AlertCircle class="w-4 h-4" /> {{ error }}
        </div>
        <div v-if="success" class="p-3 bg-green-50 text-green-700 rounded-md text-sm flex items-center gap-2">
          <CheckCircle class="w-4 h-4" /> {{ success }}
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          <input v-model="email" type="email" required class="input-field" placeholder="admin@example.com" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input v-model="password" type="password" required class="input-field" placeholder="••••••••" />
        </div>
        <button type="submit" :disabled="loading" class="btn-primary w-full flex justify-center items-center gap-2">
          <Loader2 v-if="loading" class="w-5 h-5 animate-spin" />
          <span v-else>Sign Up</span>
        </button>
        <div class="text-center mt-4 text-sm">
          <router-link to="/login" class="text-primary hover:underline">Already have an account? Sign In</router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SupabaseClient } from '@/lib/supabase'
import { GraduationCap, AlertCircle, CheckCircle, Loader2 } from 'lucide-vue-next'

const email = ref('')
const password = ref('')
const error = ref('')
const success = ref('')
const loading = ref(false)

const handleSignup = async () => {
  loading.value = true
  error.value = ''
  success.value = ''
  try {
    const supabase = SupabaseClient.getInstance()
    // 1. Create the user in Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
    })
    
    if (authError) throw authError

    // 2. Insert into the public.users table as an admin
    if (authData.user) {
      const { error: insertError } = await supabase.from('users').insert([
        { id: authData.user.id, email: email.value, role: 'admin' }
      ])
      
      if (insertError) throw insertError
      
      success.value = 'Account created successfully! You can now log in.'
      email.value = ''
      password.value = ''
    }
  } catch (err) {
    error.value = err.message || 'Failed to create account.'
  } finally {
    loading.value = false
  }
}
</script>
