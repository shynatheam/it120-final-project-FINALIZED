import { SubjectRepository } from '../repositories/SubjectRepository.js'
import { Subject } from '../models/Subject.js'

export class SubjectService {
  constructor() {
    this.repo = new SubjectRepository()
  }
  async getAllSubjects() {
    const data = await this.repo.getAll()
    return data.map(s => new Subject(s))
  }
  async createSubject(payload) {
    return await this.repo.create(payload)
  }
  async updateSubject(id, payload) {
    return await this.repo.update(id, payload)
  }
  async deleteSubject(id) {
    return await this.repo.delete(id)
  }
}