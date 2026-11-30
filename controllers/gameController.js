// controllers/gameController.js
// This file holds the logic for every CRUD action on games.
// The routes file decides WHICH function runs, and these functions do the work.

const Game = require('../models/Game');

// Dropdown options pulled straight from the model so they always match
const options = {
  platforms: Game.schema.path('platform').enumValues,
  formats: Game.schema.path('format').enumValues,
  conditions: Game.schema.path('condition').enumValues,
  statuses: Game.schema.path('status').enumValues
};

// READ - show all games (public list page)
exports.getAllGames = async (req, res) => {
  try {
    // Newest games first
    const games = await Game.find().sort({ createdAt: -1 });
    res.render('games/index', { title: 'My Collection', games });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error loading games');
  }
};

// CREATE (step 1) - show the empty "Add Game" form
exports.newGameForm = (req, res) => {
  res.render('games/new', { title: 'Add Game', game: {}, error: null, ...options });
};

// CREATE (step 2) - save the new game to the database
exports.createGame = async (req, res) => {
  try {
    await Game.create(req.body);
    res.redirect('/games');
  } catch (err) {
    // If something is missing or invalid, show the form again with the error
    res.render('games/new', { title: 'Add Game', game: req.body, error: err.message, ...options });
  }
};

// UPDATE (step 1) - show the edit form filled with the game's current info
exports.editGameForm = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.redirect('/games');
    res.render('games/edit', { title: 'Edit Game', game, error: null, ...options });
  } catch (err) {
    res.redirect('/games');
  }
};

// UPDATE (step 2) - save the changes
exports.updateGame = async (req, res) => {
  try {
    // runValidators makes sure the edit follows the same rules as the model
    await Game.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
    res.redirect('/games');
  } catch (err) {
    const game = { ...req.body, _id: req.params.id };
    res.render('games/edit', { title: 'Edit Game', game, error: err.message, ...options });
  }
};

// DELETE (step 1) - show the "Are you sure?" confirmation page
exports.deleteConfirm = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.redirect('/games');
    res.render('games/delete', { title: 'Delete Game', game });
  } catch (err) {
    res.redirect('/games');
  }
};

// DELETE (step 2) - remove the game after the user confirms
exports.deleteGame = async (req, res) => {
  try {
    await Game.findByIdAndDelete(req.params.id);
    res.redirect('/games');
  } catch (err) {
    console.error(err);
    res.redirect('/games');
  }
};