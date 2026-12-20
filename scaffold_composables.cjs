const fs = require('fs');
const path = require('path');

const files = {
  "src/composables/useStudents.js": `import { ref } from 'vue'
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
}`,
  "src/composables/useSubjects.js": `import { ref } from 'vue'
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
}`,
  "src/composables/useEnrollments.js": `import { ref } from 'vue'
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
}`
};

for (const [filePath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, filePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content);
}
console.log("Composables created.");
