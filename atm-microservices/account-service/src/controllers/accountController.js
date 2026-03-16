import Account from '../models/Account.js';

export const createAccount = async (req, res) => {
  try {
    const { userId, holderName, accountNumber } = req.body;

    if (!userId || !holderName || !accountNumber) {
      return res.status(400).json({ message: 'userId, holderName, and accountNumber are required' });
    }

    const existing = await Account.findOne({ userId });
    if (existing) {
      return res.status(400).json({ message: 'Account already exists for this user', account: existing });
    }

    const account = await Account.create({ userId, holderName, accountNumber, balance: 0 });
    return res.status(201).json(account);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAccountByUserId = async (req, res) => {
  try {
    const account = await Account.findOne({ userId: req.params.userId });
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }
    return res.json(account);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateBalance = async (req, res) => {
  try {
    const { type, amount } = req.body;
    const numericAmount = Number(amount);

    if (!['deposit', 'withdraw'].includes(type)) {
      return res.status(400).json({ message: 'Type must be deposit or withdraw' });
    }

    if (!numericAmount || numericAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' });
    }

    const account = await Account.findById(req.params.accountId);
    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    if (type === 'withdraw' && account.balance < numericAmount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    account.balance = type === 'deposit'
      ? account.balance + numericAmount
      : account.balance - numericAmount;

    await account.save();
    return res.json(account);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
