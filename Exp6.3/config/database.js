// config/database.js

const { Sequelize } = require('sequelize');

// Initialize Sequelize with SQLite
// This will create a 'database.sqlite' file in the project root.
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite',
  logging: console.log, // Enable logging to see the SQL queries
});

module.exports = sequelize;