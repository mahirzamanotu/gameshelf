// routes/games.js
// This file maps each URL to the controller function that handles it.
// Every path here starts with /games (set in app.js).

const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');

// READ - list all games            ->  GET /games
router.get('/', gameController.getAllGames);

// CREATE - show form / save game   ->  GET /games/new , POST /games
router.get('/new', gameController.newGameForm);
router.post('/', gameController.createGame);

// UPDATE - show form / save edits  ->  GET /games/:id/edit , PUT /games/:id
router.get('/:id/edit', gameController.editGameForm);
router.put('/:id', gameController.updateGame);

// DELETE - confirm page / delete   ->  GET /games/:id/delete , DELETE /games/:id
router.get('/:id/delete', gameController.deleteConfirm);
router.delete('/:id', gameController.deleteGame);

module.exports = router;