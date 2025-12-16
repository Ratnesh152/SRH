const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');
const { auth, authorize } = require('../middleware/auth');

router.get('/students', auth, authorize('faculty'), async (req, res) => {
  try {
    const { course, year, semester } = req.query;
    const query = { courseName: course, year };
    if (semester) query.semester = semester;
    const students = await Student.find(query).select('name enrollmentNo');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', auth, authorize('faculty'), async (req, res) => {
  try {
    const { course, year, semester, subject, date, lectureType, lectureNo, students } = req.body;
    
    const existing = await Attendance.findOne({ course, year, semester, subject, date, lectureType, lectureNo });
    if (existing) {
      return res.status(400).json({ message: 'Attendance already marked for this lecture/lab' });
    }
    
    const attendance = new Attendance({
      course, year, semester, subject, date, lectureType, lectureNo, students,
      markedBy: req.user.id
    });
    await attendance.save();
    res.status(201).json({ message: 'Attendance marked successfully', attendance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/student/:studentId', auth, async (req, res) => {
  try {
    const attendance = await Attendance.find({ 'students.studentId': req.params.studentId });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/subject-stats', auth, authorize('faculty'), async (req, res) => {
  try {
    const { course, year } = req.query;
    const attendance = await Attendance.find({ course, year });
    
    const stats = {};
    attendance.forEach(record => {
      const key = `${record.subject}-${record.lectureType}`;
      if (!stats[key]) {
        stats[key] = { subject: record.subject, lectureType: record.lectureType, totalLectures: 0 };
      }
      stats[key].totalLectures++;
    });
    
    res.json(Object.values(stats));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/my-attendance', auth, authorize('student'), async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    const attendance = await Attendance.find({ 'students.studentId': student._id });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
