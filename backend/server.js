const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const fs = require('fs');

if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
if (!fs.existsSync('uploads/materials')) fs.mkdirSync('uploads/materials');
if (!fs.existsSync('uploads/schedules')) fs.mkdirSync('uploads/schedules');
if (!fs.existsSync('uploads/syllabus')) fs.mkdirSync('uploads/syllabus');
if (!fs.existsSync('uploads/books')) fs.mkdirSync('uploads/books');
if (!fs.existsSync('uploads/facultyprofile')) fs.mkdirSync('uploads/facultyprofile');
if (!fs.existsSync('uploads/marquee')) fs.mkdirSync('uploads/marquee');
if (!fs.existsSync('uploads/news')) fs.mkdirSync('uploads/news');
if (!fs.existsSync('uploads/placement')) fs.mkdirSync('uploads/placement');
if (!fs.existsSync('uploads/gallery')) fs.mkdirSync('uploads/gallery');
if (!fs.existsSync('uploads/users')) fs.mkdirSync('uploads/users');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/fees', require('./routes/fees'));
app.use('/api/students', require('./routes/students'));
app.use('/api/faculty', require('./routes/faculty'));
app.use('/api/materials', require('./routes/materials'));
app.use('/api/schedules', require('./routes/schedules'));
app.use('/api/syllabus', require('./routes/syllabus'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/marquee', require('./routes/marquee'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/news', require('./routes/news'));
app.use('/api/faculty-profile', require('./routes/facultyProfile'));
app.use('/api/placement', require('./routes/placement'));
app.use('/api/admission-enquiry', require('./routes/admissionEnquiry'));
app.use('/api/gallery', require('./routes/gallery'));
app.use('/api/books', require('./routes/books'));

app.get('/', (req, res) => {
  res.json({ message: 'College Management API' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});