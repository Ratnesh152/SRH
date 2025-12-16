const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },
  hospital: { type: String, required: true },
  batch: { type: String, required: true },
  photo: { type: String },
  isActive: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Placement', placementSchema);
