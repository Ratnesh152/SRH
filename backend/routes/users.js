const express = require('express');
const router = express.Router();
const { createUser, getUsers, deleteUser, updateUser, getStudentDetails, updateStudent, getFacultyDetails, updateFaculty, upload } = require('../controllers/userController');
const { auth, authorize } = require('../middleware/auth');

router.post('/create', auth, authorize('admin', 'hr'), upload.single('photo'), createUser);
router.get('/', auth, authorize('admin', 'hr'), getUsers);
router.put('/:id', auth, authorize('admin'), updateUser);
router.get('/:id/student', auth, authorize('admin', 'hr'), getStudentDetails);
router.put('/:id/student', auth, authorize('admin', 'hr'), upload.single('photo'), updateStudent);
router.get('/:id/faculty', auth, authorize('admin', 'hr'), getFacultyDetails);
router.put('/:id/faculty', auth, authorize('admin', 'hr'), upload.single('photo'), updateFaculty);
router.delete('/:id', auth, authorize('admin', 'hr'), deleteUser);

module.exports = router;
