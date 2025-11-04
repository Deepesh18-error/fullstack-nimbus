// models/index.js

const sequelize = require('../config/database');
const Account = require('./Account');
const Transaction = require('./Transaction');

// Define associations
Account.hasMany(Transaction, { foreignKey: 'accountId' });
Transaction.belongsTo(Account, { foreignKey: 'accountId' });

const db = {
  sequelize,
  Sequelize,
  Account,
  Transaction,
};

module.exports = db;