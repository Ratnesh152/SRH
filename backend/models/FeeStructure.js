const mongoose = require('mongoose');

const feeStructureSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  year: { type: String, required: true },
  semester: String,
  tuition: { type: Number, required: true },
  admission: { type: Number, default: 0 },
  exam: { type: Number, default: 0 },
  affiliation: { type: Number, default: 0 },
  misc: { type: Number, default: 0 },
  total: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('FeeStructure', feeStructureSchema);
