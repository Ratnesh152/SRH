const express = require('express');
const router = express.Router();
const Material = require('../models/Material');
const { auth, authorize } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/materials/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

router.post('/', auth, authorize('faculty'), upload.single('file'), async (req, res) => {
  try {
    const { subject, title, type, course, semester, year } = req.body;
    const materialData = {
      subject, title, type, course, year,
      file: `/uploads/materials/${req.file.filename}`,
      uploadedBy: req.user.id
    };
    if (semester) materialData.semester = semester;
    const material = new Material(materialData);
    await material.save();
    res.status(201).json({ message: 'Material uploaded successfully', material });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const materials = await Material.find().sort({ createdAt: -1 });
    res.json(materials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', auth, authorize('faculty'), async (req, res) => {
  try {
    const material = await Material.findById(req.params.id);
    if (material?.file) {
      const filePath = path.join(__dirname, '..', material.file);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    await Material.findByIdAndDelete(req.params.id);
    res.json({ message: 'Material deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
