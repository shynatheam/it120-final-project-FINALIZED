import { ref } from 'vue'
import { SubjectService } from '../services/SubjectService.js'

export function useSubjects() {
  const subjects = ref([])
  const loading = ref(false)
  const error = ref(null)
  const service = new SubjectService()

  const fetchSubjects = async () => {
    loading.value = true
    try {
      subjects.value = await service.getAllSubjects()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  const addSubject = async (data) => {
    loading.value = true
    try {
      await service.createSubject(data)
      await fetchSubjects()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  const updateSubject = async (id, data) => {
    loading.value = true
    try {
      await service.updateSubject(id, data)
      await fetchSubjects()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  const removeSubject = async (id) => {
    loading.value = true
    try {
      await service.deleteSubject(id)
      await fetchSubjects()
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      loading.value = false
    }
  }

  return { subjects, loading, error, fetchSubjects, addSubject, updateSubject, removeSubject }
}