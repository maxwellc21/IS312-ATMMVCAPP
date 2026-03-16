import express from 'express';
import { getTransactionsByUserId, makeTransaction } from '../controllers/transactionController.js';

const router = express.Router();

router.post('/', makeTransaction);
router.get('/user/:userId', getTransactionsByUserId);

export default router;
