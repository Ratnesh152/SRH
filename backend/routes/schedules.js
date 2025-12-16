const express = require('express');
const router = express.Router();
const Schedule = require('../models/Schedule');
const { auth, authorize } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/schedules/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

router.post('/', auth, authorize('hr'), upload.single('file'), async (req, res) => {
  try {
    const { title, targetRole, year } = req.body;
    const schedule = new Schedule({
      title, targetRole, year,
      file: `/uploads/schedules/${req.file.filename}`,
      uploadedBy: req.user.id
    });
    await schedule.save();
    res.status(201).json({ message: 'Schedule uploaded successfully', schedule });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const userRole = req.user.role;
    let filter = {};
    
    if (userRole === 'student') {
      const Student = require('../models/Student');
      const student = await Student.findOne({ userId: req.user.id });
      if (student) {
        filter = { 
          $or: [
            { targetRole: 'student', title: student.courseName, year: student.year },
            { targetRole: 'both' }
          ]
        };
      }
    } else if (userRole === 'faculty') {
      const User = require('../models/User');
      const user = await User.findById(req.user.id);
      if (user) {
        filter = { 
          $or: [
            { targetRole: 'faculty', title: user.username },
            { targetRole: 'both' }
          ]
        };
      }
    }
    
    const schedules = await Schedule.find(filter).sort({ createdAt: -1 });
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', auth, authorize('hr'), async (req, res) => {
  try {
    const schedule = await Schedule.findById(req.params.id);
    if (!schedule) return res.status(404).json({ message: 'Schedule not found' });

    // Delete file from filesystem
    if (schedule.file) {
      const filePath = schedule.file.startsWith('/') ? schedule.file.substring(1) : schedule.file;
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Schedule deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
