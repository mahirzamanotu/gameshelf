// app.js
// Main file that starts my GameShelf server.

require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const app = express();


connectDB();

// Temporary test page 
app.get('/', (req, res) => {
  res.send('GameShelf server is running!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});