import express from 'express';
import { createAccount, getAccountByUserId, updateBalance } from '../controllers/accountController.js';

const router = express.Router();

router.post('/', createAccount);
router.get('/user/:userId', getAccountByUserId);
router.patch('/:accountId/balance', updateBalance);

export default router;
