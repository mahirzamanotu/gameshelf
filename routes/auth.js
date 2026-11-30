// routes/auth.js
// Login and logout routes for Google and GitHub.
// Every path here starts with /auth (set in app.js).

const express = require('express');
const passport = require('passport');
const router = express.Router();

// ----- Google -----
// Send the user to Google's login page
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google sends the user back here after they log in
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/games')
);

// ----- GitHub -----
// Send the user to GitHub's login page
router.get('/github', passport.authenticate('github'));

// GitHub sends the user back here after they log in
router.get(
  '/github/callback',
  passport.authenticate('github', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/games')
);

// ----- Logout -----
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/');
  });
});

module.exports = router;