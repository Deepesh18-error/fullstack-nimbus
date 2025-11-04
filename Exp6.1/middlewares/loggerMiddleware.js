// middleware/loggerMiddleware.js

/**
 * A simple logging middleware.
 */
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method}: ${req.url}`);
  next(); // Pass control to the next middleware function
};

module.exports = logger;