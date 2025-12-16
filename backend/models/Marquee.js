const mongoose = require('mongoose');

const marqueeSchema = new mongoose.Schema({
  text: { type: String, required: true },
  link: { type: String, default: '' },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Marquee', marqueeSchema);
