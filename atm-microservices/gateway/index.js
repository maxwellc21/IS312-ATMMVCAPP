import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createProxyMiddleware } from 'http-proxy-middleware';

dotenv.config();

const app = express();
app.use(cors());

const authService = process.env.AUTH_SERVICE_URL || 'http://localhost:4001';
const accountService = process.env.ACCOUNT_SERVICE_URL || 'http://localhost:4002';
const transactionService = process.env.TRANSACTION_SERVICE_URL || 'http://localhost:4003';

app.get('/', (req, res) => {
  res.json({ message: 'ATM API Gateway is running' });
});

app.use('/api/auth', createProxyMiddleware({ target: authService, changeOrigin: true }));
app.use('/api/accounts', createProxyMiddleware({ target: accountService, changeOrigin: true }));
app.use('/api/transactions', createProxyMiddleware({ target: transactionService, changeOrigin: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Gateway running on port ${PORT}`));
