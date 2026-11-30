// config/db.js
// This file connects my app to MongoDB Atlas using Mongoose.
// The connection string comes from the .env file so my password is not in my code.

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect using the MONGO_URI stored in .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB Atlas');
  } catch (err) {
    // If the connection fails, show the error and stop the app
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  }
};

// Export the function so app.js can use it
module.exports = connectDB;