import { ref } from 'vue'
import { StudentService } from '../services/StudentService.js'

export function useStudents() {
  const students = ref([])
  const loading = ref(false)
  const error = ref(null)
  const service = new StudentService()

  const fetchStudents = async () => {
    loading.value = true
    try {
      students.value = await service.getAllStudents()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  const addStudent = async (data) => {
    loading.value = true
    try {
      await service.createStudent(data)
      await fetchStudents()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  const updateStudent = async (id, data) => {
    loading.value = true
    try {
      await service.updateStudent(id, data)
      await fetchStudents()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  const removeStudent = async (id) => {
    loading.value = true
    try {
      await service.deleteStudent(id)
      await fetchStudents()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  return { students, loading, error, fetchStudents, addStudent, updateStudent, removeStudent }
}