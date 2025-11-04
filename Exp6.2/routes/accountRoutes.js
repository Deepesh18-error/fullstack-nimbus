// routes/accountRoutes.js

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const users = require('../models/userModel');

// Apply the authentication middleware to all routes in this file
router.use(authMiddleware);

// GET /api/account/balance
// This is a protected route
router.get('/balance', (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).send({ message: 'User not found.' });
  }
  res.status(200).send({ balance: user.balance });
});

// POST /api/account/deposit
// This is a protected route
router.post('/deposit', (req, res) => {
  const { amount } = req.body;
  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).send({ message: 'Invalid deposit amount.' });
  }

  const user = users.find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).send({ message: 'User not found.' });
  }

  user.balance += amount;
  res.status(200).send({ message: 'Deposit successful.', newBalance: user.balance });
});

module.exports = router;