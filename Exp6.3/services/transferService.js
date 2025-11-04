// services/transferService.js

const { sequelize, Account, Transaction } = require('../models');

/**
 * Transfers a specified amount from one account to another within a database transaction.
 * If any operation fails, the entire transaction is rolled back.
 * @param {number} fromAccountId - The ID of the account to debit.
 * @param {number} toAccountId - The ID of the account to credit.
 * @param {number} amount - The amount to transfer.
 * @returns {Promise<object>} A success message.
 * @throws {Error} If the transaction fails for any reason.
 */
async function transferFunds(fromAccountId, toAccountId, amount) {
  // `sequelize.transaction` automatically handles commits and rollbacks.
  return sequelize.transaction(async (t) => {
    // 1. Find the source account and lock it for the transaction
    const fromAccount = await Account.findByPk(fromAccountId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!fromAccount) {
      throw new Error('Source account not found.');
    }

    // 2. Check for sufficient funds
    if (fromAccount.balance < amount) {
      throw new Error('Insufficient funds.');
    }

    // 3. Find the destination account and lock it
    const toAccount = await Account.findByPk(toAccountId, { transaction: t, lock: t.LOCK.UPDATE });
    if (!toAccount) {
      throw new Error('Destination account not found.');
    }

    // 4. Perform the debit and credit operations
    const newFromBalance = parseFloat(fromAccount.balance) - amount;
    const newToBalance = parseFloat(toAccount.balance) + amount;

    await fromAccount.update({ balance: newFromBalance }, { transaction: t });
    await toAccount.update({ balance: newToBalance }, { transaction: t });

    // 5. Log the debit and credit transactions
    await Transaction.create({
      accountId: fromAccountId,
      amount: amount,
      type: 'debit',
    }, { transaction: t });
    
    await Transaction.create({
      accountId: toAccountId,
      amount: amount,
      type: 'credit',
    }, { transaction: t });
    
    // If all operations succeed, the transaction is automatically committed.
    return { message: 'Transfer successful!' };
  });
}

module.exports = {
  transferFunds,
};