import { SupabaseClient } from '../lib/supabase.js'

export class SubjectRepository {
  constructor() {
    this.supabase = SupabaseClient.getInstance()
  }
  async getAll() {
    const { data, error } = await this.supabase.from('subjects').select('*').order('subject_name')
    if (error) throw error
    return data
  }
  async getById(id) {
    const { data, error } = await this.supabase.from('subjects').select('*').eq('id', id).single()
    if (error) throw error
    return data
  }
  async create(payload) {
    const { data, error } = await this.supabase.from('subjects').insert([payload]).select()
    if (error) throw error
    return data[0]
  }
  async update(id, payload) {
    const { data, error } = await this.supabase.from('subjects').update(payload).eq('id', id).select()
    if (error) throw error
    return data[0]
  }
  async delete(id) {
    const { error } = await this.supabase.from('subjects').delete().eq('id', id)
    if (error) throw error
  }
}