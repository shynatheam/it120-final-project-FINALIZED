import { createClient } from '@supabase/supabase-js'

export class SupabaseClient {
  static instance = null
  
  static getInstance() {
    if (!SupabaseClient.instance) {
      const url = import.meta.env.VITE_SUPABASE_URL || ''
      const key = import.meta.env.VITE_SUPABASE_KEY || ''
      SupabaseClient.instance = createClient(url, key)
    }
    return SupabaseClient.instance
  }
}