require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const seed = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    const admin = await User.findOne({ email: 'admin@example.com' });
    if (admin) {
      console.log('Admin already exists');
      process.exit(0);
    }
    const user = new User({
      name: 'Admin',
      email: 'admin@example.com',
      password: 'admin123', 
      role: 'admin'
    });
    await user.save();
    console.log('Admin user created: admin@example.com / admin123');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
