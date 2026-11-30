// models/Game.js
// This is the Mongoose model for a game in my collection.
// It defines what information every game must have.

const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema(
  {
    // Name of the game (required)
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },

    // Which console the game is for
    platform: {
      type: String,
      required: true,
      enum: ['Nintendo Switch 2', 'Nintendo Switch', 'PS5', 'PS4', 'Xbox Series X|S', 'Xbox One', 'Other']
    },

    // Physical copy or digital download
    format: {
      type: String,
      required: true,
      enum: ['Physical', 'Digital'],
      default: 'Physical'
    },

    // Condition of the copy (digital games use "N/A (Digital)")
    condition: {
      type: String,
      required: true,
      enum: ['New / Sealed', 'Complete in Box', 'Disc / Cart Only', 'Used', 'N/A (Digital)']
    },

    // How far I am in the game
    status: {
      type: String,
      required: true,
      enum: ['Backlog', 'Playing', 'Beaten']
    },

    // How much I paid (cannot be negative)
    price: {
      type: Number,
      min: 0,
      default: 0
    }
  },
  {
    // Automatically adds createdAt and updatedAt dates
    timestamps: true
  }
);

// Export the model so the controller can use it
module.exports = mongoose.model('Game', gameSchema);