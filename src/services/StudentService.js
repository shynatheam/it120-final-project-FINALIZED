import { StudentRepository } from '../repositories/StudentRepository.js'
import { Student } from '../models/Student.js'

export class StudentService {
  constructor() {
    this.repo = new StudentRepository()
  }
  async getAllStudents() {
    const data = await this.repo.getAll()
    return data.map(s => new Student(s))
  }
  async getStudentById(id) {
    const data = await this.repo.getById(id)
    return new Student(data)
  }
  async getStudentByUserId(userId) {
    const data = await this.repo.getByUserId(userId)
    return new Student(data)
  }
  async createStudent(payload) {
    return await this.repo.create(payload)
  }
  async updateStudent(id, payload) {
    return await this.repo.update(id, payload)
  }
  async deleteStudent(id) {
    return await this.repo.delete(id)
  }
}