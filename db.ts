import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.resolve('college_cms.db');
const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS subjects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    course_id INTEGER,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS staff (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    gender TEXT,
    address TEXT,
    profile_pic TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    gender TEXT,
    course_id INTEGER,
    session_id INTEGER,
    address TEXT,
    profile_pic TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    subject_id INTEGER,
    course_id INTEGER,
    status TEXT CHECK(status IN ('Present', 'Absent')),
    date DATE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS exam_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    subject_id INTEGER,
    score INTEGER CHECK(score >= 0 AND score <= 100),
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, subject_id),
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS leaves (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    role TEXT CHECK(role IN ('student', 'staff')),
    date DATE NOT NULL,
    message TEXT,
    status TEXT DEFAULT 'Pending' CHECK(status IN ('Pending', 'Approved', 'Declined')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    message TEXT NOT NULL,
    type TEXT CHECK(type IN ('student', 'staff')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
  );
`);

// Insert sample data
console.log('Initializing database with sample data...');
const insertCourse = db.prepare('INSERT OR IGNORE INTO courses (id, name) VALUES (?, ?)');
insertCourse.run(1, 'Computer Science');
insertCourse.run(2, 'Information Technology');

const insertSession = db.prepare('INSERT OR IGNORE INTO sessions (id, name) VALUES (?, ?)');
insertSession.run(1, '2023-2024');
insertSession.run(2, '2024-2025');

const insertSubject = db.prepare('INSERT OR IGNORE INTO subjects (id, name, course_id) VALUES (?, ?, ?)');
insertSubject.run(1, 'Data Structures', 1);
insertSubject.run(2, 'Web Development', 1);
insertSubject.run(3, 'Networking', 2);

const insertStaff = db.prepare('INSERT OR IGNORE INTO staff (id, full_name, email, password, gender, address) VALUES (?, ?, ?, ?, ?, ?)');
insertStaff.run(1, 'John Staff', 'staff@cms.com', '123456', 'Male', '123 Staff St');

const insertStudent = db.prepare('INSERT OR IGNORE INTO students (id, full_name, email, password, gender, course_id, session_id, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
insertStudent.run(1, 'Jane Student', 'student@cms.com', '123456', 'Female', 1, 1, '456 Student Ave');

const insertAttendance = db.prepare('INSERT OR IGNORE INTO attendance (student_id, subject_id, course_id, status, date) VALUES (?, ?, ?, ?, ?)');
insertAttendance.run(1, 1, 1, 'Present', '2024-03-10');
insertAttendance.run(1, 2, 1, 'Absent', '2024-03-10');
insertAttendance.run(1, 1, 1, 'Present', '2024-03-11');

export default db;
