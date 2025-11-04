// middleware/authMiddleware.js

const jwt = require('jsonwebtoken');
const config = require('../config');

/**
 * Verifies the JWT provided in the Authorization header.
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(403).send({ message: 'No token provided.' });
  }

  // The token is expected to be in the format "Bearer <token>"
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(403).send({ message: 'Malformed token.' });
  }

  jwt.verify(token, config.jwtSecret, (err, decoded) => {
    if (err) {
      return res.status(401).send({ message: 'Unauthorized! Invalid Token.' });
    }
    // Attach the decoded user payload to the request object
    req.userId = decoded.id;
    next();
  });
};

module.exports = verifyToken;