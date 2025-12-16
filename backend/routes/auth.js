const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { updatePassword } = require('../controllers/passwordController');
const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', auth, getMe);
router.put('/update-password', auth, updatePassword);

module.exports = router;