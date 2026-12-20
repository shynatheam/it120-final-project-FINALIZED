import { SupabaseClient } from '../lib/supabase.js'

export class StudentRepository {
  constructor() {
    this.supabase = SupabaseClient.getInstance()
  }
  async getAll() {
    const { data, error } = await this.supabase.from('students').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return data
  }
  async getById(id) {
    const { data, error } = await this.supabase.from('students').select('*').eq('id', id).single()
    if (error) throw error
    return data
  }
  async getByUserId(userId) {
    const { data, error } = await this.supabase.from('students').select('*').eq('user_id', userId).single()
    if (error) throw error
    return data
  }
  async create(payload) {
    const { data, error } = await this.supabase.from('students').insert([payload]).select()
    if (error) throw error
    return data[0]
  }
  async update(id, payload) {
    const { data, error } = await this.supabase.from('students').update(payload).eq('id', id).select()
    if (error) throw error
    return data[0]
  }
  async delete(id) {
    const { error } = await this.supabase.from('students').delete().eq('id', id)
    if (error) throw error
  }
}