const express = require('express');
const router = express.Router();
const Gallery = require('../models/Gallery');
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/gallery/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const galleries = await Gallery.find({ isActive: true }).sort({ year: -1, category: 1 });
    res.json(galleries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const galleries = await Gallery.find().sort({ year: -1, category: 1 });
    res.json(galleries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', auth, upload.array('images', 50), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const { category, year, isActive } = req.body;
    const images = req.files.map(file => `/uploads/gallery/${file.filename}`);
    const gallery = new Gallery({ category, year, images, isActive });
    await gallery.save();
    res.status(201).json(gallery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put('/:id', auth, upload.array('images', 50), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const { category, year, isActive } = req.body;
    const updateData = { category, year, isActive };
    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => `/uploads/gallery/${file.filename}`);
    }
    const gallery = await Gallery.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(gallery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const gallery = await Gallery.findById(req.params.id);
    if (gallery?.images) {
      gallery.images.forEach(image => {
        const imagePath = path.join(__dirname, '..', image);
        if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
      });
    }
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
