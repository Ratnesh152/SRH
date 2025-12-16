const mongoose = require('mongoose');

const admissionEnquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  courseInterested: { type: String },
  qualification: { type: String },
  address: { type: String },
  status: { type: String, enum: ['pending', 'contacted', 'admitted', 'rejected'], default: 'pending' },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('AdmissionEnquiry', admissionEnquirySchema);
