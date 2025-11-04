// routes/transferRoutes.js

const express = require('express');
const router = express.Router();
const { transferFunds } = require('../services/transferService');

// POST /api/transfer
router.post('/', async (req, res) => {
  const { fromAccountId, toAccountId, amount } = req.body;

  if (!fromAccountId || !toAccountId || !amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid request body.' });
  }

  try {
    const result = await transferFunds(fromAccountId, toAccountId, parseFloat(amount));
    res.status(200).json(result);
  } catch (error) {
    // If transferFunds throws an error, the transaction was rolled back.
    console.error('Transaction failed:', error.message);
    res.status(500).json({ error: `Transaction failed: ${error.message}` });
  }
});

module.exports = router;