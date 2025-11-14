const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getChallenge, completeChallenge, getHistory } = require('../controllers/challengeController');

// Protected routes
router.post('/getChallenge', getChallenge);
router.post('/completeChallenge', authMiddleware, completeChallenge);
router.get('/history', authMiddleware, getHistory);

module.exports = router;


