const mongoose = require('mongoose');

const feePaymentSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  courseName: { type: String, required: true },
  year: String,
  semester: String,
  amount: { type: Number, required: true },
  paymentDate: { type: Date, default: Date.now },
  paymentMode: { type: String, enum: ['Cash', 'Online', 'Cheque', 'DD'], default: 'Cash' },
  transactionId: String,
  receiptNo: String,
  remarks: String
}, { timestamps: true });

module.exports = mongoose.model('FeePayment', feePaymentSchema);
