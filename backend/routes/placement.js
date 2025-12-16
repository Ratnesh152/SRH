const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Placement = require('../models/Placement');
const auth = require('../middleware/auth');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/placement/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const placements = await Placement.find({ isActive: true }).sort({ order: 1 });
    res.json(placements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const placements = await Placement.find().sort({ order: 1 });
    res.json(placements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const placementData = { ...req.body, photo: req.file ? `/uploads/placement/${req.file.filename}` : undefined };
    const placement = new Placement(placementData);
    await placement.save();
    res.status(201).json(placement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', auth, upload.single('photo'), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const updateData = { ...req.body };
    if (req.file) updateData.photo = `/uploads/placement/${req.file.filename}`;
    const placement = await Placement.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(placement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const placement = await Placement.findById(req.params.id);
    if (placement?.photo) {
      const photoPath = path.join(__dirname, '..', placement.photo);
      if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
    }
    await Placement.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
