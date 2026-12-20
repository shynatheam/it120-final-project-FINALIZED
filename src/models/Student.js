export class Student {
  constructor(data) {
    this.id = data.id;
    this.user_id = data.user_id;
    this.student_number = data.student_number;
    this.first_name = data.first_name;
    this.last_name = data.last_name;
    this.fullName = `${data.first_name} ${data.last_name}`;
    this.course = data.course;
    this.year_level = data.year_level;
    this.section = data.section;
    this.gender = data.gender;
    this.contact_number = data.contact_number;
    this.address = data.address;
    this.status = data.status;
    this.created_at = data.created_at;
  }
}