// routes/games.js
// This file maps each URL to the controller function that handles it.
// Every path here starts with /games (set in app.js).
// Viewing is public. Create, Update, and Delete need a login (ensureAuth).

const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const { ensureAuth } = require('../middleware/auth');

// READ - list all games (PUBLIC)    ->  GET /games
router.get('/', gameController.getAllGames);

// CREATE (login required)           ->  GET /games/new , POST /games
router.get('/new', ensureAuth, gameController.newGameForm);
router.post('/', ensureAuth, gameController.createGame);

// UPDATE (login required)           ->  GET /games/:id/edit , PUT /games/:id
router.get('/:id/edit', ensureAuth, gameController.editGameForm);
router.put('/:id', ensureAuth, gameController.updateGame);

// DELETE (login required)           ->  GET /games/:id/delete , DELETE /games/:id
router.get('/:id/delete', ensureAuth, gameController.deleteConfirm);
router.delete('/:id', ensureAuth, gameController.deleteGame);

module.exports = router;