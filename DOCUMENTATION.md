# IT106 Final Project Documentation

> Fill in every blank marked `[ ... ]`. Sections that could be completed
> directly from your source code are already written. When done, export this
> file to PDF/Word as `IT106_FinalProject_GroupXX_StudentManagementSystem`.

---

## 1. Title Page

- **Project Title:** Student Management System
- **Course Title:** IT 106 – Integrative Programming and Technologies
- **Section:** [ ... ]
- **Group Number:** [ ... ]
- **Members:** [ Name 1, Name 2, Name 3, Name 4 ]
- **Instructor:** John Michael F. Cutamora
- **Date Submitted:** [ ... ]

---

## 2. Introduction

The Student Management System (SMS) is a web-based application that helps an
academic office create and maintain student records, subjects, and enrollments
in one place. Manual record-keeping (spreadsheets, paper forms) is slow,
error-prone, and hard to search. This system centralizes that data in a
PostgreSQL database and exposes it through a clean web interface with secure,
role-based access. The project also serves as an integrative demonstration of
the core IT 106 concepts: frontend/backend integration, REST APIs, JSON data
exchange, object-oriented programming, and software design patterns.

---

## 3. Objectives of the Project

**General Objective**
To design and develop an integrated web-based application that demonstrates CRUD
operations, database connectivity, API integration, and the application of
programming concepts.

**Specific Objectives**
1. Develop a functional web-based application using Vue 3 and Supabase.
2. Implement complete CRUD operations for students, subjects, and enrollments.
3. Integrate a PostgreSQL database with related tables and constraints.
4. Provide REST API endpoints (Supabase PostgREST) returning JSON.
5. Apply object-oriented programming (model, service, repository classes).
6. Apply software design patterns (Singleton, Repository, Service layer, MVC).
7. Test the system against its functional requirements.

---

## 4. Scope and Limitations

The system focuses on managing student records, subjects, and enrollments —
including adding, updating, deleting, searching, and viewing — with role-based
access for administrators and students. It validates user input before saving.

It does **not** include online payment processing, automatic grade computation
beyond stored values, or integration with external university systems. Seeded
demo students are read-only and cannot log in unless a matching Supabase Auth
account is created.

---

## 5. System Features

| Feature        | Description                                                      |
|----------------|------------------------------------------------------------------|
| Login / Logout | Authorized users access the system via Supabase Auth (JWT)       |
| Role Routing   | Admin → dashboard/management; Student → profile                  |
| Dashboard      | Displays summary statistics                                      |
| Manage Students| Add, view, edit, delete, and search student records             |
| Manage Subjects| Add, view, edit, delete subjects                                |
| Enrollments    | Enroll students in subjects, edit grades, drop enrollments      |
| Validation     | Required fields, contact-number pattern, route guards           |
| UI/UX          | Responsive layout, sidebar nav, modals, toasts, dark mode       |

---

## 6. System Architecture

```
[ User Interface ]
   → [ Vue Components / Views ]
      → [ Composables (reactive state) ]
         → [ Service classes (business logic) ]
            → [ Repository classes (data access) ]
               → [ Supabase client — Singleton ]
                  → [ Supabase REST API / PostgreSQL ]
```

The frontend never talks to the database directly. UI events call composables,
which call service classes, which delegate to repository classes that issue
queries through a single shared Supabase client instance.

---

## 7. Database Design

**Tables:** `users`, `students`, `subjects`, `enrollments`
(see `schema.sql` for the full DDL).

**Entity Relationship (summary)**
- `users` 1 — 0..1 `students` (a student profile may link to a user account)
- `students` 1 — * `enrollments`
- `subjects` 1 — * `enrollments`
- `enrollments` is the junction table for the many-to-many
  `students` ↔ `subjects` relationship.

> **[ Insert ERD diagram image here ]** — you can generate one from the
> Supabase dashboard (Database → Schema Visualizer) and screenshot it.

**Example table — `students`**

| Field Name      | Data Type    | Description                       |
|-----------------|--------------|-----------------------------------|
| id              | uuid         | Primary key                       |
| user_id         | uuid         | Foreign key → users.id            |
| student_number  | varchar      | Unique student number             |
| first_name      | varchar      | First name                        |
| last_name       | varchar      | Last name                         |
| course          | varchar      | Program (BSIT, BSCS, …)           |
| year_level      | integer      | 1–6                               |
| section         | varchar      | Section                           |
| gender          | varchar      | Male / Female                     |
| contact_number  | varchar      | Contact number                    |
| address         | text         | Address                           |
| status          | varchar      | active / inactive / graduated     |
| created_at      | timestamptz  | Date created                      |

---

## 8. API Documentation

Base URL: `https://YOUR-PROJECT.supabase.co/rest/v1` · Format: JSON
Headers: `apikey`, `Authorization: Bearer <anon key>`

| Method | Endpoint                  | Description          |
|--------|---------------------------|----------------------|
| GET    | `/students`               | Get all students     |
| GET    | `/students?id=eq.<id>`    | Get one student      |
| POST   | `/students`               | Add new student      |
| PATCH  | `/students?id=eq.<id>`    | Update a student     |
| DELETE | `/students?id=eq.<id>`    | Delete a student     |

(The same pattern applies to `/subjects` and `/enrollments`.)

---

## 9. Screenshots of the System

> Paste screenshots below.

- [ ] Login page
- [ ] Dashboard
- [ ] Add form (student/subject)
- [ ] Data table / list view
- [ ] Edit form
- [ ] Delete confirmation dialog
- [ ] Search / filter result
- [ ] API test in Postman / Thunder Client

---

## 10. Testing Results

| Test Case        | Expected Output        | Actual Output          | Status |
|------------------|------------------------|------------------------|--------|
| Add new record   | Record is saved        | Record was saved       | Passed |
| Edit record      | Record is updated      | Record was updated     | Passed |
| Delete record    | Record is removed      | Record was removed     | Passed |
| Search record    | Matching data appears  | Matching data appeared | Passed |
| Login (valid)    | User is authenticated  | [ ... ]                | [ ... ]|
| Login (invalid)  | Error is shown         | [ ... ]                | [ ... ]|
| Enroll student   | Enrollment is created  | [ ... ]                | [ ... ]|

---

## 11. Conclusion

The group developed a fully functional Student Management System that integrates
a Vue 3 frontend with a Supabase/PostgreSQL backend. The project applied CRUD
operations, a REST API with JSON exchange, authentication and role-based access,
input validation, object-oriented programming (model/service/repository
classes), and design patterns (Singleton, Repository, Service layer, MVC). The
system meets the functional requirements set for the IT 106 final project.

---

## 12. References

- Vue.js Documentation — https://vuejs.org
- Vue Router — https://router.vuejs.org
- Pinia — https://pinia.vuejs.org
- Supabase Documentation — https://supabase.com/docs
- Tailwind CSS — https://tailwindcss.com
- Vite — https://vitejs.dev
- [ Add any tutorials/articles used ]

---

## Appendix A — Individual Contribution Report

| Member   | Assigned Task          | Output Completed                  | Rating |
|----------|------------------------|-----------------------------------|--------|
| [ ... ]  | Frontend development   | UI pages / components             | 25%    |
| [ ... ]  | Backend / API          | Services, repositories, API tests | 25%    |
| [ ... ]  | Database design        | Schema, seed data, ERD            | 25%    |
| [ ... ]  | Documentation / testing| This document, test cases         | 25%    |
