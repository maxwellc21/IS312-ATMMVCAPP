import Transaction from '../models/Transaction.js';
import { changeBalance, getAccountByUserId } from '../services/accountApi.js';

export const makeTransaction = async (req, res) => {
  try {
    const { userId, type, amount } = req.body;
    const numericAmount = Number(amount);

    if (!userId || !type || !numericAmount) {
      return res.status(400).json({ message: 'userId, type, and amount are required' });
    }

    const account = await getAccountByUserId(userId);
    const updatedAccount = await changeBalance(account._id, type, numericAmount);

    const transaction = await Transaction.create({
      userId,
      accountId: account._id,
      type,
      amount: numericAmount,
      balanceAfter: updatedAccount.balance
    });

    return res.status(201).json({ transaction, account: updatedAccount });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getTransactionsByUserId = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    return res.json(transactions);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
