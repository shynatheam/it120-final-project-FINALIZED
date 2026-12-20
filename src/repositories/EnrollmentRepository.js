import { SupabaseClient } from '../lib/supabase.js'

export class EnrollmentRepository {
  constructor() {
    this.supabase = SupabaseClient.getInstance()
  }
  async getAll() {
    const { data, error } = await this.supabase.from('enrollments').select('*, students(*), subjects(*)').order('enrolled_at', { ascending: false })
    if (error) throw error
    return data
  }
  async getByStudentId(studentId) {
    const { data, error } = await this.supabase.from('enrollments').select('*, subjects(*)').eq('student_id', studentId)
    if (error) throw error
    return data
  }
  async create(payload) {
    const { data, error } = await this.supabase.from('enrollments').insert([payload]).select()
    if (error) throw error
    return data[0]
  }
  async update(id, payload) {
    const { data, error } = await this.supabase.from('enrollments').update(payload).eq('id', id).select()
    if (error) throw error
    return data[0]
  }
  async delete(id) {
    const { error } = await this.supabase.from('enrollments').delete().eq('id', id)
    if (error) throw error
  }
}