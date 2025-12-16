const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const FacultyProfile = require('../models/FacultyProfile');
const auth = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/facultyprofile/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Get all active faculty (public)
router.get('/', async (req, res) => {
  try {
    const faculty = await FacultyProfile.find({ isActive: true }).sort({ order: 1 });
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all faculty (HR only)
router.get('/all', auth, async (req, res) => {
  try {
    if (!['hr', 'admin'].includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    const faculty = await FacultyProfile.find().sort({ order: 1 });
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create faculty (HR only)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    if (!['hr', 'admin'].includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    const facultyData = { ...req.body, image: req.file ? `/uploads/facultyprofile/${req.file.filename}` : null };
    const faculty = new FacultyProfile(facultyData);
    await faculty.save();
    res.status(201).json(faculty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update faculty (HR only)
router.put('/:id', auth, upload.single('image'), async (req, res) => {
  try {
    if (!['hr', 'admin'].includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    const updateData = { ...req.body };
    if (req.file) updateData.image = `/uploads/facultyprofile/${req.file.filename}`;
    const faculty = await FacultyProfile.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(faculty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete faculty (HR only)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (!['hr', 'admin'].includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    
    const faculty = await FacultyProfile.findById(req.params.id);
    if (!faculty) return res.status(404).json({ message: 'Faculty not found' });

    // Delete image from filesystem
    if (faculty.image) {
      const filePath = faculty.image.startsWith('/') ? faculty.image.substring(1) : faculty.image;
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await FacultyProfile.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
