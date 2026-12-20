import { ref } from 'vue'
import { EnrollmentService } from '../services/EnrollmentService.js'

export function useEnrollments() {
  const enrollments = ref([])
  const loading = ref(false)
  const error = ref(null)
  const service = new EnrollmentService()

  const fetchEnrollments = async () => {
    loading.value = true
    try {
      enrollments.value = await service.getAllEnrollments()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  const fetchStudentEnrollments = async (studentId) => {
    loading.value = true
    try {
      return await service.getStudentEnrollments(studentId)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  const enroll = async (data) => {
    loading.value = true
    try {
      await service.enrollStudent(data)
      await fetchEnrollments()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  const editGrade = async (id, grade) => {
    loading.value = true
    try {
      await service.updateGrade(id, grade)
      await fetchEnrollments()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  const dropEnrollment = async (id) => {
    loading.value = true
    try {
      await service.removeEnrollment(id)
      await fetchEnrollments()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  return { enrollments, loading, error, fetchEnrollments, fetchStudentEnrollments, enroll, editGrade, dropEnrollment }
}