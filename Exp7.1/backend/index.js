// backend/index.js

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS middleware
// This allows the frontend (running on http://localhost:3000) to make requests to this backend.
app.use(cors());

// A simple in-memory data source
const users = [
  { id: 1, name: 'Alice', role: 'Admin' },
  { id: 2, name: 'Bob', role: 'Developer' },
  { id: 3, name: 'Charlie', role: 'User' }
];

// Define a simple API endpoint to get the users
app.get('/api/users', (req, res) => {
  console.log('GET /api/users request received');
  res.json(users);
});

