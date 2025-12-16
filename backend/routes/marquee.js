const express = require('express');
const router = express.Router();
const Marquee = require('../models/Marquee');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/marquee/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Get all active marquees (public)
router.get('/', async (req, res) => {
  try {
    const marquees = await Marquee.find({ isActive: true }).sort({ order: 1 });
    res.json(marquees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all marquees (HR only)
router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const marquees = await Marquee.find().sort({ order: 1 });
    res.json(marquees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create marquee (HR only)
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const data = { ...req.body };
    if (req.file) data.link = `/uploads/marquee/${req.file.filename}`;
    const marquee = new Marquee(data);
    await marquee.save();
    res.status(201).json(marquee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update marquee (HR only)
router.put('/:id', auth, upload.single('file'), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const data = { ...req.body };
    if (req.file) data.link = `/uploads/marquee/${req.file.filename}`;
    const marquee = await Marquee.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(marquee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete marquee (HR only)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const marquee = await Marquee.findById(req.params.id);
    if (marquee?.link) {
      const filePath = path.join(__dirname, '..', marquee.link);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await Marquee.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
