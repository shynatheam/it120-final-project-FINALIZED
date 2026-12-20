export class Subject {
  constructor(data) {
    this.id = data.id;
    this.subject_code = data.subject_code;
    this.subject_name = data.subject_name;
    this.units = data.units;
    this.semester = data.semester;
    this.school_year = data.school_year;
    this.created_at = data.created_at;
  }
}