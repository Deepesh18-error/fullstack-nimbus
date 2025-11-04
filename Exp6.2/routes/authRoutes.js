// routes/authRoutes.js

const express = require('express');
const router = express.Router();
const authService = require('../services/authService');
const users = require('../models/userModel');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send({ message: 'Email and password are required.' });
  }

  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).send({ message: 'User already exists.' });
  }

  const hashedPassword = await authService.hashPassword(password);
  const newUser = {
    id: users.length + 1, // Simple ID generation
    email,
    password: hashedPassword,
    balance: 1000 // Starting balance for new user
  };

  users.push(newUser);
  res.status(201).send({ message: 'User registered successfully!' });
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(404).send({ message: 'User not found.' });
  }

  const isPasswordValid = await authService.comparePasswords(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).send({ message: 'Invalid Password!' });
  }

  const token = authService.generateToken(user);
  res.status(200).send({
    id: user.id,
    email: user.email,
    accessToken: token
  });
});

module.exports = router;