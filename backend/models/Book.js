const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  isbn: { type: String },
  publisher: { type: String },
  year: { type: String },
  description: { type: String },
  coverImage: { type: String },
  file: { type: String },
  fileType: { type: String, enum: ['pdf', 'epub', 'doc'], default: 'pdf' },
  isActive: { type: Boolean, default: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
