// middleware/authMiddleware.js

/**
 * A simple authentication middleware.
 * This middleware checks for a valid 'Authorization' header.
 */
const auth = (req, res, next) => {
  const token = req.headers['authorization'];

  if (token === 'mysecrettoken') {
    next(); // If the token is valid, proceed to the next middleware or route handler
  } else {
    res.status(401).send('Unauthorized'); // If the token is invalid, send a 401 Unauthorized response
  }
};

module.exports = auth;