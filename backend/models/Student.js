const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  photo: { type: String },
  name: { type: String, required: true },
  dob: { type: String, required: true },
  gender: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  fatherName: { type: String, required: true },
  motherName: { type: String, required: true },
  parentPhone: { type: String, required: true },
  address: { type: String, required: true },
  enrollmentNo: { type: String, required: true, unique: true },
  semester: { 
    type: String, 
    required: function() { 
      return this.courseName === 'B.SC. NURSING'; 
    } 
  },
  year: { type: String, required: true },
  courseName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);
