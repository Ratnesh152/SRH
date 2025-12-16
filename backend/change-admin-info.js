const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const newUsername = 'admin'; // Change this to your desired username
const newPassword = 'admin123'; // Change this to your desired password

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/college_db')
  .then(async () => {
    console.log('Connected to college-db');
    
    
    const admin = await User.findOne({ username: 'admin' });
    if (!admin) {
      console.log('admin1 user not found!');
      process.exit(1);
    }

    admin.username = newUsername;
    admin.password = newPassword;
    await admin.save();
    
    console.log('Admin updated successfully!');
    console.log('New Username:', newUsername);
    console.log('New Password:', newPassword);
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });
