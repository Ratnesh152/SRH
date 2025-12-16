const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  course: { type: String, required: true },
  year: { type: String, required: true },
  semester: { type: String },
  subject: { type: String, required: true },
  date: { type: Date, required: true },
  lectureType: { type: String, enum: ['Lecture', 'Lab'], required: true },
  lectureNo: { type: Number, required: true },
  students: [{
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    status: { type: String, enum: ['Present', 'Absent'], required: true }
  }],
  markedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attendance', attendanceSchema);
