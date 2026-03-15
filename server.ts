import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import db from './db';
import multer from 'multer';
import fs from 'fs';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/images', express.static(path.resolve('public/images')));

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = './public/images';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '_' + file.originalname);
  }
});
const upload = multer({ storage });

// API Routes
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  console.log(`Login attempt for email: ${email}`);
  
  if (email === 'admin' && password === '123456') {
    console.log('Super Admin login successful');
    return res.json({ role: 'superadmin', id: 0, full_name: 'Super Admin', profile_pic: null });
  }

  const staff = db.prepare('SELECT * FROM staff WHERE email = ? AND password = ?').get(email, password);
  if (staff) {
    console.log(`Staff login successful: ${staff.full_name} (ID: ${staff.id})`);
    return res.json({ role: 'staff', ...staff });
  }

  const student = db.prepare('SELECT * FROM students WHERE email = ? AND password = ?').get(email, password);
  if (student) {
    console.log(`Student login successful: ${student.full_name} (ID: ${student.id})`);
    return res.json({ role: 'student', ...student });
  }

  console.log(`Login failed for email: ${email}`);
  res.status(401).json({ error: 'Invalid credentials' });
});

// Super Admin Stats
app.get('/api/superadmin/stats', (req, res) => {
  try {
    console.log('Fetching super admin stats');
    const studentsResult = db.prepare('SELECT COUNT(*) as count FROM students').get();
    const studentsCount = studentsResult ? (studentsResult as any).count : 0;
    const staffResult = db.prepare('SELECT COUNT(*) as count FROM staff').get();
    const staffCount = staffResult ? (staffResult as any).count : 0;
    const coursesResult = db.prepare('SELECT COUNT(*) as count FROM courses').get();
    const coursesCount = coursesResult ? (coursesResult as any).count : 0;
    const subjectsResult = db.prepare('SELECT COUNT(*) as count FROM subjects').get();
    const subjectsCount = subjectsResult ? (subjectsResult as any).count : 0;
    
    const attendanceData = db.prepare(`
      SELECT s.name as subject, COUNT(a.id) as present_count 
      FROM subjects s 
      LEFT JOIN attendance a ON s.id = a.subject_id AND a.status = 'Present'
      GROUP BY s.id
    `).all() || [];

    res.json({ studentsCount, staffCount, coursesCount, subjectsCount, attendanceData });
  } catch (error: any) {
    console.error('Admin stats error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// Staff Stats
app.get('/api/staff/stats/:staffId', (req, res) => {
  try {
    const staffId = req.params.staffId;
    console.log(`Fetching staff stats for ID: ${staffId}`);
    
    const studentsResult = db.prepare('SELECT COUNT(*) as count FROM students').get();
    const studentsCount = studentsResult ? (studentsResult as any).count : 0;

    const attendanceResult = db.prepare('SELECT COUNT(*) as count FROM attendance').get();
    const attendanceCount = attendanceResult ? (attendanceResult as any).count : 0;

    const leavesResult = db.prepare("SELECT COUNT(*) as count FROM leaves WHERE user_id = ? AND role = 'staff'").get(staffId);
    const leavesCount = leavesResult ? (leavesResult as any).count : 0;

    const subjectsResult = db.prepare('SELECT COUNT(*) as count FROM subjects').get();
    const subjectsCount = subjectsResult ? (subjectsResult as any).count : 0;

    const ratio = db.prepare(`
      SELECT status, COUNT(*) as count FROM attendance GROUP BY status
    `).all() || [];

    const attendanceData = db.prepare(`
      SELECT s.name as subject, COUNT(a.id) as present_count 
      FROM subjects s 
      LEFT JOIN attendance a ON s.id = a.subject_id AND a.status = 'Present'
      GROUP BY s.id
    `).all() || [];

    res.json({ studentsCount, attendanceCount, leavesCount, subjectsCount, ratio, attendanceData });
  } catch (error: any) {
    console.error('Staff stats error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// Student Stats
app.get('/api/student/stats/:studentId', (req, res) => {
  try {
    const studentId = req.params.studentId;
    console.log(`Fetching student stats for ID: ${studentId}`);

    const attendedResult = db.prepare("SELECT COUNT(*) as count FROM attendance WHERE student_id = ? AND status = 'Present'").get(studentId);
    const attended = attendedResult ? (attendedResult as any).count : 0;

    const totalResult = db.prepare('SELECT COUNT(*) as count FROM attendance WHERE student_id = ?').get(studentId);
    const total = totalResult ? (totalResult as any).count : 0;

    const subjectsResult = db.prepare('SELECT COUNT(*) as count FROM subjects WHERE course_id = (SELECT course_id FROM students WHERE id = ?)').get(studentId);
    const subjectsCount = subjectsResult ? (subjectsResult as any).count : 0;

    const attendanceData = db.prepare(`
      SELECT s.name as subject, COUNT(a.id) as present_count 
      FROM subjects s 
      LEFT JOIN attendance a ON s.id = a.subject_id AND a.status = 'Present' AND a.student_id = ?
      WHERE s.course_id = (SELECT course_id FROM students WHERE id = ?)
      GROUP BY s.id
    `).all(studentId, studentId) || [];

    res.json({ attended, total, subjectsCount, attendanceData });
  } catch (error: any) {
    console.error('Student stats error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

app.get('/api/student/exams/:studentId', (req, res) => {
  const scores = db.prepare(`
    SELECT e.*, s.name as subject_name 
    FROM exam_scores e 
    JOIN subjects s ON e.subject_id = s.id 
    WHERE e.student_id = ?
  `).all(req.params.studentId);
  res.json(scores);
});

app.get('/api/student/attendance/:studentId', (req, res) => {
  const attendance = db.prepare(`
    SELECT a.*, s.name as subject_name 
    FROM attendance a 
    JOIN subjects s ON a.subject_id = s.id 
    WHERE a.student_id = ? 
    ORDER BY a.date DESC
  `).all(req.params.studentId);
  res.json(attendance);
});

// CRUD Operations
app.get('/api/courses', (req, res) => res.json(db.prepare('SELECT * FROM courses').all()));
app.post('/api/courses', (req, res) => {
  db.prepare('INSERT INTO courses (name) VALUES (?)').run(req.body.name);
  res.json({ success: true });
});
app.delete('/api/courses/:id', (req, res) => {
  db.prepare('DELETE FROM courses WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.get('/api/subjects', (req, res) => res.json(db.prepare('SELECT s.*, c.name as course_name FROM subjects s JOIN courses c ON s.course_id = c.id').all()));
app.post('/api/subjects', (req, res) => {
  db.prepare('INSERT INTO subjects (name, course_id) VALUES (?, ?)').run(req.body.name, req.body.course_id);
  res.json({ success: true });
});
app.delete('/api/subjects/:id', (req, res) => {
  db.prepare('DELETE FROM subjects WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.get('/api/staff', (req, res) => res.json(db.prepare('SELECT * FROM staff').all()));
app.post('/api/staff', upload.single('profile_pic'), (req, res) => {
  const { full_name, email, gender, address } = req.body;
  const profile_pic = (req as any).file ? (req as any).file.filename : null;
  db.prepare('INSERT INTO staff (full_name, email, password, gender, address, profile_pic) VALUES (?, ?, ?, ?, ?, ?)').run(full_name, email, '123456', gender, address, profile_pic);
  res.json({ success: true });
});
app.delete('/api/staff/:id', (req, res) => {
  db.prepare('DELETE FROM staff WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.get('/api/students', (req, res) => res.json(db.prepare('SELECT s.*, c.name as course_name FROM students s JOIN courses c ON s.course_id = c.id').all()));
app.post('/api/students', upload.single('profile_pic'), (req, res) => {
  const { full_name, email, gender, course_id, session_id, address } = req.body;
  const profile_pic = (req as any).file ? (req as any).file.filename : null;
  db.prepare('INSERT INTO students (full_name, email, password, gender, course_id, session_id, address, profile_pic) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(full_name, email, '123456', gender, course_id, session_id, address, profile_pic);
  res.json({ success: true });
});
app.delete('/api/students/:id', (req, res) => {
  db.prepare('DELETE FROM students WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

app.get('/api/attendance', (req, res) => {
  const { date, course_id, subject_id } = req.query;
  const students = db.prepare('SELECT * FROM students WHERE course_id = ?').all(course_id);
  const attendance = db.prepare('SELECT * FROM attendance WHERE date = ? AND subject_id = ?').all(date, subject_id);
  res.json({ students, attendance });
});

app.post('/api/attendance', (req, res) => {
  const { date, subject_id, course_id, records } = req.body;
  db.prepare('DELETE FROM attendance WHERE date = ? AND subject_id = ?').run(date, subject_id);
  const insert = db.prepare('INSERT INTO attendance (student_id, subject_id, course_id, status, date) VALUES (?, ?, ?, ?, ?)');
  const transaction = db.transaction((recs) => {
    for (const rec of recs) insert.run(rec.student_id, subject_id, course_id, rec.status, date);
  });
  transaction(records);
  res.json({ success: true });
});

app.get('/api/exams', (req, res) => {
  const { course_id, subject_id } = req.query;
  const students = db.prepare('SELECT * FROM students WHERE course_id = ?').all(course_id);
  const scores = db.prepare('SELECT * FROM exam_scores WHERE subject_id = ?').all(subject_id);
  res.json({ students, scores });
});

app.post('/api/exams', (req, res) => {
  const { subject_id, scores } = req.body;
  const upsert = db.prepare('INSERT INTO exam_scores (student_id, subject_id, score) VALUES (?, ?, ?) ON CONFLICT(student_id, subject_id) DO UPDATE SET score=excluded.score, updated_at=CURRENT_TIMESTAMP');
  const transaction = db.transaction((scs) => {
    for (const sc of scs) upsert.run(sc.student_id, subject_id, sc.score);
  });
  transaction(scores);
  res.json({ success: true });
});

app.get('/api/leaves', (req, res) => res.json(db.prepare('SELECT * FROM leaves ORDER BY created_at DESC').all()));
app.get('/api/leaves/:role/:userId', (req, res) => res.json(db.prepare('SELECT * FROM leaves WHERE role = ? AND user_id = ? ORDER BY created_at DESC').all(req.params.role, req.params.userId)));
app.post('/api/leaves', (req, res) => {
  const { user_id, role, date, message } = req.body;
  db.prepare('INSERT INTO leaves (user_id, role, date, message) VALUES (?, ?, ?, ?)').run(user_id, role, date, message);
  res.json({ success: true });
});
app.post('/api/leaves/status', (req, res) => {
  db.prepare('UPDATE leaves SET status = ? WHERE id = ?').run(req.body.status, req.body.id);
  res.json({ success: true });
});

app.get('/api/notifications/:type', (req, res) => res.json(db.prepare('SELECT * FROM notifications WHERE type = ? ORDER BY created_at DESC').all(req.params.type)));
app.post('/api/notifications', (req, res) => {
  db.prepare('INSERT INTO notifications (message, type) VALUES (?, ?)').run(req.body.message, req.body.type);
  res.json({ success: true });
});

app.get('/api/feedback', (req, res) => res.json(db.prepare('SELECT f.*, s.full_name FROM feedback f JOIN students s ON f.student_id = s.id').all()));
app.post('/api/feedback', (req, res) => {
  db.prepare('INSERT INTO feedback (student_id, message) VALUES (?, ?)').run(req.body.student_id, req.body.message);
  res.json({ success: true });
});

// Vite middleware for development
if (process.env.NODE_ENV !== 'production') {
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  app.use(express.static('dist'));
  app.get('*', (req, res) => res.sendFile(path.resolve('dist/index.html')));
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
