-- Run this in the Supabase SQL editor to populate your application with required dummy data

-- 1. Insert Subjects
INSERT INTO subjects (id, subject_code, subject_name, units, semester, school_year) VALUES
  (gen_random_uuid(), 'IT101', 'Introduction to Computing', 3, '1st', '2025-2026'),
  (gen_random_uuid(), 'IT102', 'Computer Programming 1', 3, '1st', '2025-2026'),
  (gen_random_uuid(), 'IT103', 'Computer Programming 2', 3, '2nd', '2025-2026'),
  (gen_random_uuid(), 'IT104', 'Data Structures and Algorithms', 3, '1st', '2026-2027'),
  (gen_random_uuid(), 'IT105', 'Information Management', 3, '2nd', '2026-2027'),
  (gen_random_uuid(), 'IT106', 'Web Systems and Technologies', 3, '1st', '2027-2028'),
  (gen_random_uuid(), 'GE101', 'Purposive Communication', 3, '1st', '2025-2026'),
  (gen_random_uuid(), 'GE102', 'Mathematics in the Modern World', 3, '2nd', '2025-2026');

-- 2. Let's create some dummy users and students
-- Note: In a real app, users are created through Auth first. 
-- For our dummy data, we will bypass Auth and insert straight into public.users and public.students
-- so you don't have to manually sign up 10 people. The app will just read them normally!

DO $$
DECLARE
    user_id_1 UUID := gen_random_uuid();
    user_id_2 UUID := gen_random_uuid();
    user_id_3 UUID := gen_random_uuid();
    user_id_4 UUID := gen_random_uuid();
    user_id_5 UUID := gen_random_uuid();
    user_id_6 UUID := gen_random_uuid();
    user_id_7 UUID := gen_random_uuid();
    user_id_8 UUID := gen_random_uuid();
    user_id_9 UUID := gen_random_uuid();
    user_id_10 UUID := gen_random_uuid();
    
    student_id_1 UUID := gen_random_uuid();
    student_id_2 UUID := gen_random_uuid();
    student_id_3 UUID := gen_random_uuid();
    student_id_4 UUID := gen_random_uuid();
    student_id_5 UUID := gen_random_uuid();
    student_id_6 UUID := gen_random_uuid();
    student_id_7 UUID := gen_random_uuid();
    student_id_8 UUID := gen_random_uuid();
    student_id_9 UUID := gen_random_uuid();
    student_id_10 UUID := gen_random_uuid();
    
    subj_1 UUID; subj_2 UUID; subj_3 UUID; subj_4 UUID; subj_5 UUID;
BEGIN
    -- Temporary insert into auth.users is blocked by Supabase directly, so we just append them locally
    -- For read-only student demo purposes, having them in public.users is enough for joining.
    INSERT INTO users (id, email, role) VALUES
    (user_id_1, 'student1@domain.com', 'student'), (user_id_2, 'student2@domain.com', 'student'),
    (user_id_3, 'student3@domain.com', 'student'), (user_id_4, 'student4@domain.com', 'student'),
    (user_id_5, 'student5@domain.com', 'student'), (user_id_6, 'student6@domain.com', 'student'),
    (user_id_7, 'student7@domain.com', 'student'), (user_id_8, 'student8@domain.com', 'student'),
    (user_id_9, 'student9@domain.com', 'student'), (user_id_10, 'student10@domain.com', 'student');

    -- Insert Students
    INSERT INTO students (id, user_id, student_number, first_name, last_name, course, year_level, section, gender, contact_number, address, status) VALUES
    (student_id_1, user_id_1, '2023-0001', 'Juan', 'Dela Cruz', 'BSIT', 3, 'A', 'Male', '09123456789', 'Manila', 'active'),
    (student_id_2, user_id_2, '2023-0002', 'Maria', 'Santos', 'BSCS', 3, 'B', 'Female', '09123456788', 'Quezon City', 'active'),
    (student_id_3, user_id_3, '2024-0003', 'Jose', 'Rizal', 'BSIS', 2, 'A', 'Male', '09123456787', 'Laguna', 'active'),
    (student_id_4, user_id_4, '2024-0004', 'Andres', 'Bonifacio', 'BSBA', 2, 'C', 'Male', '09123456786', 'Tondo', 'inactive'),
    (student_id_5, user_id_5, '2025-0005', 'Gabriela', 'Silang', 'BSN', 1, 'A', 'Female', '09123456785', 'Ilocos', 'active'),
    (student_id_6, user_id_6, '2022-0006', 'Tony', 'Stark', 'BSIT', 4, 'B', 'Male', '09123456784', 'Makati', 'active'),
    (student_id_7, user_id_7, '2022-0007', 'Bruce', 'Wayne', 'BSCS', 4, 'A', 'Male', '09123456783', 'Pasig', 'graduated'),
    (student_id_8, user_id_8, '2025-0008', 'Diana', 'Prince', 'BSIS', 1, 'B', 'Female', '09123456782', 'Taguig', 'active'),
    (student_id_9, user_id_9, '2024-0009', 'Clark', 'Kent', 'BSBA', 2, 'A', 'Male', '09123456781', 'Mandaluyong', 'active'),
    (student_id_10, user_id_10, '2025-0010', 'Peter', 'Parker', 'BSN', 1, 'C', 'Male', '09123456780', 'Pasay', 'active');

    -- Grab UUIDs of subjects we just created above
    SELECT id INTO subj_1 FROM subjects WHERE subject_code = 'IT101';
    SELECT id INTO subj_2 FROM subjects WHERE subject_code = 'IT102';
    SELECT id INTO subj_3 FROM subjects WHERE subject_code = 'IT106';
    SELECT id INTO subj_4 FROM subjects WHERE subject_code = 'GE101';
    SELECT id INTO subj_5 FROM subjects WHERE subject_code = 'GE102';

    -- Insert Enrollments (Grades range from 1.0 to 3.0 for passed, 5.0 for failed)
    INSERT INTO enrollments (student_id, subject_id, grade, remarks) VALUES
    (student_id_1, subj_1, 1.25, 'passed'),
    (student_id_1, subj_2, 1.50, 'passed'),
    (student_id_2, subj_1, 1.00, 'passed'),
    (student_id_2, subj_4, 1.75, 'passed'),
    (student_id_3, subj_1, 5.00, 'failed'),
    (student_id_3, subj_2, 2.75, 'passed'),
    (student_id_4, subj_5, NULL, 'in progress'),
    (student_id_5, subj_4, 1.50, 'passed'),
    (student_id_6, subj_3, 1.25, 'passed'),
    (student_id_6, subj_5, 2.00, 'passed'),
    (student_id_7, subj_3, 1.00, 'passed'),
    (student_id_8, subj_1, 3.00, 'passed'),
    (student_id_9, subj_4, 5.00, 'failed'),
    (student_id_10, subj_4, NULL, 'in progress'),
    (student_id_10, subj_5, NULL, 'in progress');

END $$;
