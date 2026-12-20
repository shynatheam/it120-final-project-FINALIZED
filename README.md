# Student Management System (SMS)

**IT 106 – Integrative Programming and Technologies** · Final Course Project

A web-based CRUD application for managing student records, subjects, and
enrollments. Built with Vue 3 and Supabase (PostgreSQL), it demonstrates
frontend/backend integration, a REST API with JSON data exchange,
authentication with role-based access, object-oriented design, and software
design patterns.

---

## 1. Technology Stack (Option C – Hybrid)

| Layer        | Technology                                   |
|--------------|----------------------------------------------|
| Frontend     | Vue 3, Vue Router, Pinia, Tailwind CSS, Vite |
| Backend/API  | Supabase (PostgREST auto-generated REST API) |
| Database     | PostgreSQL (hosted on Supabase)              |
| Auth         | Supabase Auth (email/password, JWT sessions) |
| Data format  | JSON                                          |

---

## 2. Features

- **Authentication** – sign up, login, logout, JWT session, role-based routing
  (`admin` vs `student`).
- **Dashboard** – summary statistics (StatCards).
- **Students** – full CRUD, search/filter, detail view.
- **Subjects** – full CRUD.
- **Enrollments** – enroll a student in a subject, edit grade, drop enrollment
  (junction table demonstrating a many-to-many relationship).
- **Validation** – required fields, contact-number pattern, role/route guards.
- **UI** – responsive layout, navigation sidebar, modals, confirm dialogs,
  toast notifications, dark mode.

---

## 3. Project Structure

```
src/
├── components/      Reusable UI + feature components (students, subjects, enrollments, ui, layout)
├── composables/     Vue composables (useStudents, useSubjects, useEnrollments, useTheme)
├── lib/             supabase.js  → Singleton Supabase client
├── models/          OOP model classes (Student, Subject, Enrollment)
├── repositories/    Data-access layer (Repository pattern)
├── services/        Business-logic layer (Service classes)
├── stores/          Pinia stores (authStore)
├── router/          Vue Router config + auth guards
└── views/           Pages (Landing, Login, Signup, Dashboard, Students, …)
schema.sql           Database DDL (run first)
seed.sql             Sample data (run second)
```

---

## 4. Architecture

```
User → Vue Components (Views)
         → Composables (state)
            → Service classes (business logic)
               → Repository classes (data access)
                  → Supabase client (Singleton)
                     → Supabase REST API / PostgreSQL
```

---

## 5. Setup & Installation

### Prerequisites
- Node.js 18+
- A free Supabase project (https://supabase.com)

### Steps

1. **Clone & install**
   ```bash
   npm install
   ```

2. **Create the database**
   - Open your Supabase project → **SQL Editor**.
   - Run `schema.sql` (creates the tables, keys, constraints).
   - Run `seed.sql` (inserts sample subjects, students, enrollments).

3. **Configure environment**
   - Copy `.env.example` to `.env`.
   - Fill in from Supabase → **Project Settings → API**:
     ```
     VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
     VITE_SUPABASE_KEY=YOUR-ANON-PUBLIC-KEY
     ```

4. **Create an admin account**
   - Run the app and go to `/signup` to create an admin login
     (signup inserts a `users` row with `role = 'admin'`).

5. **Run**
   ```bash
   npm run dev      # development
   npm run build    # production build
   npm run preview  # preview production build
   ```

---

## 6. REST API (Supabase PostgREST)

Supabase auto-generates a REST API over the database. Base URL:
`https://YOUR-PROJECT.supabase.co/rest/v1`. All requests require the headers
`apikey: <anon key>` and `Authorization: Bearer <anon key>`. Responses are JSON.

| Method | Endpoint                          | Purpose              |
|--------|-----------------------------------|----------------------|
| GET    | `/students`                       | Retrieve all records |
| GET    | `/students?id=eq.<id>`            | Retrieve one record  |
| POST   | `/students`                       | Add new record       |
| PATCH  | `/students?id=eq.<id>`            | Update record        |
| DELETE | `/students?id=eq.<id>`            | Delete record        |

Example response:
```json
{
  "id": "…",
  "student_number": "2023-0001",
  "first_name": "Juan",
  "last_name": "Dela Cruz",
  "course": "BSIT",
  "year_level": 3
}
```

> Use Postman or Thunder Client against these endpoints for the API-testing
> screenshots required by the rubric.

---

## 7. OOP & Design Patterns

| Concept / Pattern  | Where it is applied                                            |
|--------------------|---------------------------------------------------------------|
| Model classes      | `models/Student.js`, `Subject.js`, `Enrollment.js`            |
| Repository pattern | `repositories/*Repository.js` (encapsulate DB queries)        |
| Service layer      | `services/*Service.js` (business logic, map rows → models)    |
| Singleton          | `lib/supabase.js` – single shared Supabase client instance    |
| MVC-style layering | Views (V) ↔ Service/Repository (C) ↔ Models (M)               |

---

## 8. Database

4 related tables: `users`, `students`, `subjects`, `enrollments`
with primary keys, foreign keys, CHECK constraints, and a unique
`(student_id, subject_id)` enrollment constraint. See `schema.sql` and the
documentation for the full ERD.

---

## 9. Authors

Group _[number]_ – IT 106 – _[Section]_
Instructor: John Michael F. Cutamora
