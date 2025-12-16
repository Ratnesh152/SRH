const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const News = require('../models/News');
const auth = require('../middleware/auth');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/news/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Get all active news (public)
router.get('/', async (req, res) => {
  try {
    const news = await News.find({ isActive: true }).sort({ date: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all news (HR only)
router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const news = await News.find().sort({ date: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create news (HR only)
router.post('/', auth, upload.fields([{ name: 'pdfFile' }, { name: 'image' }]), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const newsData = {
      ...req.body,
      pdfFile: req.files?.pdfFile?.[0] ? `/uploads/news/${req.files.pdfFile[0].filename}` : undefined,
      image: req.files?.image?.[0] ? `/uploads/news/${req.files.image[0].filename}` : undefined
    };
    const news = new News(newsData);
    await news.save();
    res.status(201).json(news);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update news (HR only)
router.put('/:id', auth, upload.fields([{ name: 'pdfFile' }, { name: 'image' }]), async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const updateData = { ...req.body };
    if (req.files?.pdfFile) updateData.pdfFile = `/uploads/news/${req.files.pdfFile[0].filename}`;
    if (req.files?.image) updateData.image = `/uploads/news/${req.files.image[0].filename}`;
    const news = await News.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(news);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete news (HR only)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const news = await News.findById(req.params.id);
    if (news?.pdfFile) {
      const pdfPath = path.join(__dirname, '..', news.pdfFile);
      if (fs.existsSync(pdfPath)) fs.unlinkSync(pdfPath);
    }
    if (news?.image) {
      const imagePath = path.join(__dirname, '..', news.image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }
    await News.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
