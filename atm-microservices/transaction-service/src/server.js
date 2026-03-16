import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import transactionRoutes from './routes/transactionRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Transaction service running' });
});

app.use('/transactions', transactionRoutes);

const PORT = process.env.PORT || 4003;
app.listen(PORT, () => console.log(`Transaction service running on port ${PORT}`));
