// index.js

const express = require('express');
const { sequelize, Account } = require('./models');
const transferRoutes = require('./routes/transferRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// API Routes
app.use('/api/transfer', transferRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.send('Transactional System API is running.');
});

// Function to initialize the database
async function initializeDatabase() {
  try {
    // Sync all models with the database. `force: true` will drop tables if they exist.
    await sequelize.sync({ force: true });
    console.log('Database synchronized successfully.');

    // Create a couple of sample accounts for testing
    await Account.bulkCreate([
      { name: 'Alice', balance: 1000.00 },
      { name: 'Bob', balance: 500.00 },
    ]);
    console.log('Sample accounts created.');
  } catch (error) {
    console.error('Unable to initialize the database:', error);
  }
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  initializeDatabase();
});