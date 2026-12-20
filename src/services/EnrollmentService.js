import { EnrollmentRepository } from '../repositories/EnrollmentRepository.js'
import { Enrollment } from '../models/Enrollment.js'

export class EnrollmentService {
  constructor() {
    this.repo = new EnrollmentRepository()
  }
  async getAllEnrollments() {
    const data = await this.repo.getAll()
    return data.map(e => new Enrollment(e))
  }
  async getStudentEnrollments(studentId) {
    const data = await this.repo.getByStudentId(studentId)
    return data.map(e => new Enrollment(e))
  }
  async calculateRemarks(grade) {
    if (!grade) return 'in progress'
    return parseFloat(grade) <= 3.0 ? 'passed' : 'failed'
  }
  async enrollStudent(payload) {
    payload.remarks = await this.calculateRemarks(payload.grade)
    return await this.repo.create(payload)
  }
  async updateGrade(id, grade) {
    const remarks = await this.calculateRemarks(grade)
    return await this.repo.update(id, { grade, remarks })
  }
  async removeEnrollment(id) {
    return await this.repo.delete(id)
  }
}