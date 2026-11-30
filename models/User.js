// models/User.js
// Stores each person who logs in with Google or GitHub.

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    // Which service they logged in with: "google" or "github"
    provider: { type: String, required: true },

    // Their unique ID from Google or GitHub
    providerId: { type: String, required: true },

    // Name shown in the navbar
    displayName: { type: String },

    // Email (if the service shares it)
    email: { type: String },

    // Profile picture URL
    avatar: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);