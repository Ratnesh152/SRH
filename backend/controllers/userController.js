const User = require('../models/User');
const Student = require('../models/Student');
const Faculty = require('../models/Faculty');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/users/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

exports.upload = multer({ storage });

exports.createUser = async (req, res) => {
  try {
    const { username, email, password, role, name, dob, gender, phone, fatherName, motherName, parentPhone, address, enrollmentNo, semester, year, courseName, empId } = req.body;
    const creatorRole = req.user.role;

    if (creatorRole === 'admin' && !['hr', 'enquiry_manager'].includes(role)) {
      return res.status(403).json({ message: 'Admin can only create HR and Enquiry Manager users' });
    }

    if (creatorRole === 'hr' && !['student', 'faculty'].includes(role)) {
      return res.status(403).json({ message: 'HR can only create student and faculty users' });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = new User({ username, email, password, role });
    await user.save();

    if (role === 'student') {
      const studentData = {
        userId: user._id,
        photo: req.file ? `/uploads/users/${req.file.filename}` : null,
        name, dob, gender, phone, email, fatherName, motherName, parentPhone, address, enrollmentNo, year, courseName
      };
      if (semester) studentData.semester = semester;
      const student = new Student(studentData);
      await student.save();
    } else if (role === 'faculty') {
      const faculty = new Faculty({
        userId: user._id,
        photo: req.file ? `/uploads/users/${req.file.filename}` : null,
        name, phone, empId, email
      });
      await faculty.save();
    }

    res.status(201).json({ 
      message: 'User created successfully',
      user: { username: user.username, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const creatorRole = req.user.role;
    let filter = {};

    if (creatorRole === 'admin') {
      filter = { role: { $in: ['hr', 'enquiry_manager'] } };
    } else if (creatorRole === 'hr') {
      filter = { role: { $in: ['student', 'faculty'] } };
    }

    const users = await User.find(filter).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const updateData = { username, email };
    if (password) {
      updateData.password = password;
    }
    const user = await User.findByIdAndUpdate(req.params.id, updateData, { new: true }).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ message: 'User updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role === 'student') {
      const student = await Student.findOne({ userId: user._id });
      if (student?.photo) {
        const photoPath = path.join(__dirname, '..', student.photo);
        if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
      }
      await Student.deleteOne({ userId: user._id });
    } else if (user.role === 'faculty') {
      const faculty = await Faculty.findOne({ userId: user._id });
      if (faculty?.photo) {
        const photoPath = path.join(__dirname, '..', faculty.photo);
        if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
      }
      await Faculty.deleteOne({ userId: user._id });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStudentDetails = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.params.id });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const { name, dob, gender, phone, email, fatherName, motherName, parentPhone, address, enrollmentNo, semester, year, courseName } = req.body;
    const updateData = { name, dob, gender, phone, email, fatherName, motherName, parentPhone, address, enrollmentNo, year, courseName };
    if (semester) updateData.semester = semester;
    
    if (req.file) {
      updateData.photo = `/uploads/users/${req.file.filename}`;
    }

    const student = await Student.findOneAndUpdate({ userId: req.params.id }, updateData, { new: true });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student updated successfully', student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFacultyDetails = async (req, res) => {
  try {
    const faculty = await Faculty.findOne({ userId: req.params.id });
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    res.json(faculty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateFaculty = async (req, res) => {
  try {
    const { name, phone, empId, email } = req.body;
    const updateData = { name, phone, empId, email };
    
    if (req.file) {
      updateData.photo = `/uploads/users/${req.file.filename}`;
    }

    const faculty = await Faculty.findOneAndUpdate({ userId: req.params.id }, updateData, { new: true });
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    res.json({ message: 'Faculty updated successfully', faculty });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
