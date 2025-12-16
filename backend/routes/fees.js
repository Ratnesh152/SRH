const express = require('express');
const router = express.Router();
const { updateFeeStructure, getFeeStructure } = require('../controllers/feeController');
const { auth, authorize } = require('../middleware/auth');

router.post('/structure', auth, authorize('hr', 'admin'), updateFeeStructure);
router.get('/structure', auth, getFeeStructure);

module.exports = router;
