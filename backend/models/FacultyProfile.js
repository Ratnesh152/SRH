const mongoose = require('mongoose');

const facultyProfileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  qualification: { type: String },
  image: { type: String },
  category: { type: String, enum: ['key', 'external', 'non-teaching'], required: true },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('FacultyProfile', facultyProfileSchema);
