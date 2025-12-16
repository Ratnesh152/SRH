const express = require('express');
const router = express.Router();
const Faculty = require('../models/Faculty');
const { auth } = require('../middleware/auth');

router.get('/profile', auth, async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ userId: req.user.id });
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty profile not found' });
    }
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
