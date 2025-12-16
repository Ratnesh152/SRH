const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['Notes', 'Assignment'], required: true },
  course: { type: String, required: true },
  semester: { 
    type: String, 
    required: function() {
      return this.course === 'B.SC. NURSING';
    }
  },
  year: { type: String, required: true },
  file: { type: String, required: true },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Material', materialSchema);
