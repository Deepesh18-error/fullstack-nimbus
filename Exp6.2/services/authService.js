// services/authService.js

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const config = require('../config');
const users = require('../models/userModel');

/**
 * Generates a JWT for a given user.
 * @param {object} user - The user object.
 * @returns {string} The generated JWT.
 */
function generateToken(user) {
  const payload = {
    id: user.id,
    email: user.email
  };
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '1h' }); // Token expires in 1 hour
}

/**
 * Hashes a password using bcrypt.
 * @param {string} password - The plain-text password.
 * @returns {Promise<string>} The hashed password.
 */
async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compares a plain-text password with a hashed password.
 * @param {string} plainPassword - The plain-text password from the user.
 * @param {string} hashedPassword - The hashed password from the database.
 * @returns {Promise<boolean>} True if the passwords match, false otherwise.
 */
async function comparePasswords(plainPassword, hashedPassword) {
  return bcrypt.compare(plainPassword, hashedPassword);
}

module.exports = {
  generateToken,
  hashPassword,
  comparePasswords
};