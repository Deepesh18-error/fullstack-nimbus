// index.js

const express = require('express');
const loggerMiddleware = require('./middleware/loggerMiddleware');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// Apply the logging middleware to all incoming requests
app.use(loggerMiddleware);

// Use the API routes
app.use('/api', apiRoutes);

// A simple route for the root of the application
app.get('/', (req, res) => {
  res.send('Welcome to the Middleware Demo!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
