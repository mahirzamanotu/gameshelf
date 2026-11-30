// config/passport.js
// Sets up login with Google and GitHub using Passport.

const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/User');

// Find the user in my database, or create them on their first login
async function findOrCreateUser(profile, provider) {
  let user = await User.findOne({ provider, providerId: profile.id });

  if (!user) {
    user = await User.create({
      provider,
      providerId: profile.id,
      displayName: profile.displayName || profile.username,
      email: profile.emails && profile.emails[0] ? profile.emails[0].value : '',
      avatar: profile.photos && profile.photos[0] ? profile.photos[0].value : ''
    });
  }
  return user;
}

// ----- Google login -----
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.BASE_URL}/auth/google/callback`
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await findOrCreateUser(profile, 'google');
        done(null, user);
      } catch (err) {
        done(err);
      }
    }
  )
);

// ----- GitHub login -----
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: `${process.env.BASE_URL}/auth/github/callback`,
      scope: ['user:email']
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const user = await findOrCreateUser(profile, 'github');
        done(null, user);
      } catch (err) {
        done(err);
      }
    }
  )
);

// Save only the user's database ID in the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Use that ID to load the full user on each page visit
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});