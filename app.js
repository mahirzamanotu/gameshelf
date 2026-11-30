// app.js
// Main file that starts my GameShelf server.

// Load the secret values from .env (this must be first)
require('dotenv').config();

const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const connectDB = require('./config/db');
const gameRoutes = require('./routes/games'); // NEW - my game routes

const app = express();

// Connect to MongoDB Atlas
connectDB();

// ----- Settings -----
// Use EJS for my pages and tell Express where the views folder is
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ----- Middleware -----
// Read form data sent from my pages
app.use(express.urlencoded({ extended: true }));
// Let forms send PUT and DELETE requests using ?_method=PUT or ?_method=DELETE
app.use(methodOverride('_method'));
// Serve my CSS and other public files
app.use(express.static(path.join(__dirname, 'public')));

// ----- Routes -----
// Home / splash page
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// All game pages (list, add, edit, delete)
app.use('/games', gameRoutes); // NEW

// ----- Start the server -----
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});