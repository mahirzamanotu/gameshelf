// app.js
// Main file that starts my GameShelf server.

// Load the secret values from .env (this must be first)
require('dotenv').config();

const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const session = require('express-session');
const passport = require('passport');
const { MongoStore } = require('connect-mongo');
const connectDB = require('./config/db');
const gameRoutes = require('./routes/games');
const authRoutes = require('./routes/auth');

// Load my Google and GitHub login setup
require('./config/passport');

const app = express();

// Connect to MongoDB Atlas
connectDB();

// Render runs behind a proxy, so trust it for secure cookies
app.set('trust proxy', 1);

// ----- Settings -----
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ----- Middleware -----
// Read form data sent from my pages
app.use(express.urlencoded({ extended: true }));
// Let forms send PUT and DELETE requests
app.use(methodOverride('_method'));
// Serve my CSS and other public files
app.use(express.static(path.join(__dirname, 'public')));

// Sessions remember who is logged in (saved in MongoDB so they survive restarts)
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // stay logged in for 1 day
  })
);

// Start Passport and connect it to the session
app.use(passport.initialize());
app.use(passport.session());

// Make the logged-in user available on every page as "user"
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});

// ----- Routes -----
// Home / splash page
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// Privacy policy page (required by Google login)
app.get('/privacy', (req, res) => {
  res.render('privacy', { title: 'Privacy Policy' });
});

// Login page
app.get('/login', (req, res) => {
  if (req.isAuthenticated()) return res.redirect('/games');
  res.render('login', { title: 'Log In' });
});

// Google and GitHub login/logout
app.use('/auth', authRoutes);

// All game pages (list is public; add, edit, delete need login)
app.use('/games', gameRoutes);

// ----- Start the server -----
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});