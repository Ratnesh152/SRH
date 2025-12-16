const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  category: { type: String, required: true },
  year: { type: String, required: true },
  images: [{ type: String }],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);
