const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');

const createAdmin = async () => {
  await connectDB();

  const adminExists = await User.findOne({ email: 'admin@admin.com' });
  if (!adminExists) {
    const admin = new User({
      fullName: 'Admin',
      email: 'admin@admin.com',
      password: 'admin7788',
      role: 'admin',
      isAdmin: true,
      approved: true,
      // Dummy data for required fields
      address: 'Admin Address',
      city_id: new mongoose.Types.ObjectId(),
      sub_area_id: new mongoose.Types.ObjectId(),
      phone: '0000000000',
      username: 'admin',
    });
    await admin.save();
    console.log('Admin user created');
  } else {
    console.log('Admin user already exists');
  }

  mongoose.connection.close();
};

createAdmin();
