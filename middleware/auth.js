// middleware/auth.js
// Blocks pages that need a login.
// If the user is logged in, continue. If not, send them to the login page.

module.exports.ensureAuth = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};