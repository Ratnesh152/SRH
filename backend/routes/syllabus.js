const express = require('express');
const router = express.Router();
const Syllabus = require('../models/Syllabus');
const { auth, authorize } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/syllabus/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

router.post('/', auth, authorize('hr'), upload.single('file'), async (req, res) => {
  try {
    const { course, year } = req.body;
    const syllabus = new Syllabus({
      course, year,
      file: `/uploads/syllabus/${req.file.filename}`,
      uploadedBy: req.user.id
    });
    await syllabus.save();
    res.status(201).json({ message: 'Syllabus uploaded successfully', syllabus });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const userRole = req.user.role;
    
    if (userRole === 'student') {
      const Student = require('../models/Student');
      const student = await Student.findOne({ userId: req.user.id });
      if (student) {
        const syllabus = await Syllabus.find({ 
          course: student.courseName, 
          year: student.year 
        }).sort({ createdAt: -1 });
        return res.json(syllabus);
      }
      return res.json([]);
    }
    
    const syllabus = await Syllabus.find({}).sort({ createdAt: -1 });
    res.json(syllabus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', auth, authorize('hr'), async (req, res) => {
  try {
    const syllabus = await Syllabus.findById(req.params.id);
    if (syllabus?.file) {
      const filePath = path.join(__dirname, '..', syllabus.file);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await Syllabus.findByIdAndDelete(req.params.id);
    res.json({ message: 'Syllabus deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
