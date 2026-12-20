import { defineStore } from 'pinia'
import { SupabaseClient } from '../lib/supabase.js'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const role = ref(null)
  const supabase = SupabaseClient.getInstance()

  async function login(email, password) {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({ email, password })
    if (authError) throw authError
    
    user.value = authData.user
    
    const { data: userData, error: userError } = await supabase.from('users').select('role').eq('id', user.value.id).single()
    if (!userError && userData) {
      role.value = userData.role
    }
  }

  async function logout() {
    await supabase.auth.signOut()
    user.value = null
    role.value = null
  }

  async function checkSession() {
    const { data } = await supabase.auth.getSession()
    if (data.session) {
      user.value = data.session.user
      const { data: userData } = await supabase.from('users').select('role').eq('id', user.value.id).single()
      if (userData) role.value = userData.role
    }
  }

  return { user, role, login, logout, checkSession }
})