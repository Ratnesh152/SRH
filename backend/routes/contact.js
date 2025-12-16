const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const auth = require('../middleware/auth');

// Submit contact form (public)
router.post('/', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get all messages (HR only)
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark as read (HR only)
router.put('/:id/read', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    const contact = await Contact.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
    res.json(contact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete message (HR only)
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'hr') return res.status(403).json({ message: 'Access denied' });
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
