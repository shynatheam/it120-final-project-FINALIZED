export class Enrollment {
  constructor(data) {
    this.id = data.id;
    this.student_id = data.student_id;
    this.subject_id = data.subject_id;
    this.grade = data.grade;
    this.remarks = data.remarks;
    this.enrolled_at = data.enrolled_at;
    this.student = data.students || null;
    this.subject = data.subjects || null;
  }
}