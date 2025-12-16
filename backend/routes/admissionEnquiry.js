const express = require('express');
const router = express.Router();
const AdmissionEnquiry = require('../models/AdmissionEnquiry');
const auth = require('../middleware/auth');

router.post('/', async (req, res) => {
  try {
    const enquiry = new AdmissionEnquiry(req.body);
    await enquiry.save();
    res.status(201).json({ message: 'Enquiry submitted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    if (!['hr', 'enquiry_manager'].includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    const enquiries = await AdmissionEnquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    if (!['hr', 'enquiry_manager'].includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    const enquiry = await AdmissionEnquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(enquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    if (!['hr', 'enquiry_manager'].includes(req.user.role)) return res.status(403).json({ message: 'Access denied' });
    await AdmissionEnquiry.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
