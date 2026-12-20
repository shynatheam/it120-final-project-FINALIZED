-- =====================================================================
-- Student Management System (IT 106 Final Project)
-- Database Schema / DDL for Supabase (PostgreSQL)
-- ---------------------------------------------------------------------
-- Run this FIRST in the Supabase SQL Editor, then run seed.sql.
-- Tables: users, students, subjects, enrollments (4 related tables)
-- =====================================================================

-- Clean slate (safe to re-run)
DROP TABLE IF EXISTS enrollments CASCADE;
DROP TABLE IF EXISTS students    CASCADE;
DROP TABLE IF EXISTS subjects    CASCADE;
DROP TABLE IF EXISTS users       CASCADE;

-- ---------------------------------------------------------------------
-- 1. users  — stores application accounts and their role
--    id mirrors the Supabase auth.users id for authenticated accounts.
-- ---------------------------------------------------------------------
CREATE TABLE users (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email       VARCHAR(255) NOT NULL UNIQUE,
    role        VARCHAR(20)  NOT NULL DEFAULT 'student'
                CHECK (role IN ('admin', 'student')),
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
-- 2. subjects  — catalog of subjects/courses that can be enrolled in
-- ---------------------------------------------------------------------
CREATE TABLE subjects (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subject_code  VARCHAR(20)  NOT NULL UNIQUE,
    subject_name  VARCHAR(150) NOT NULL,
    units         INTEGER      NOT NULL DEFAULT 3 CHECK (units > 0 AND units <= 6),
    semester      VARCHAR(10)  NOT NULL CHECK (semester IN ('1st', '2nd', 'summer')),
    school_year   VARCHAR(15)  NOT NULL,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
-- 3. students  — student profile, optionally linked to a user account
--    FK: user_id -> users.id
-- ---------------------------------------------------------------------
CREATE TABLE students (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    student_number  VARCHAR(20)  NOT NULL UNIQUE,
    first_name      VARCHAR(80)  NOT NULL,
    last_name       VARCHAR(80)  NOT NULL,
    course          VARCHAR(20)  NOT NULL,
    year_level      INTEGER      NOT NULL CHECK (year_level BETWEEN 1 AND 6),
    section         VARCHAR(10),
    gender          VARCHAR(10)  CHECK (gender IN ('Male', 'Female')),
    contact_number  VARCHAR(15),
    address         TEXT,
    status          VARCHAR(15)  NOT NULL DEFAULT 'active'
                    CHECK (status IN ('active', 'inactive', 'graduated')),
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ---------------------------------------------------------------------
-- 4. enrollments  — junction table linking students <-> subjects
--    FK: student_id -> students.id, subject_id -> subjects.id
--    A student cannot be enrolled in the same subject twice.
-- ---------------------------------------------------------------------
CREATE TABLE enrollments (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id   UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    subject_id   UUID NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    grade        NUMERIC(3,2) CHECK (grade >= 1.00 AND grade <= 5.00),
    remarks      VARCHAR(20) NOT NULL DEFAULT 'in progress'
                 CHECK (remarks IN ('passed', 'failed', 'in progress')),
    enrolled_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (student_id, subject_id)
);

-- ---------------------------------------------------------------------
-- Helpful indexes for search/filter performance
-- ---------------------------------------------------------------------
CREATE INDEX idx_students_user_id     ON students(user_id);
CREATE INDEX idx_students_status      ON students(status);
CREATE INDEX idx_enrollments_student  ON enrollments(student_id);
CREATE INDEX idx_enrollments_subject  ON enrollments(subject_id);

-- =====================================================================
-- (Optional but recommended) Row Level Security
-- For a class demo with the anon key, you can keep RLS disabled, OR
-- enable it and add permissive policies. Uncomment to enable:
-- =====================================================================
-- ALTER TABLE users       ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE students    ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE subjects    ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "authenticated full access" ON students
--   FOR ALL TO authenticated USING (true) WITH CHECK (true);
-- (repeat per table as needed)
