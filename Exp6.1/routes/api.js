// routes/api.js

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// A public route that does not require authentication
router.get('/public', (req, res) => {
  res.send('This is a public route.');
});

// A protected route that requires authentication
// The authMiddleware will be executed before the route handler
router.get('/protected', authMiddleware, (req, res) => {
  res.send('This is a protected route. You are authorized!');
});

module.exports = router;