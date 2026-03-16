import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import accountRoutes from './routes/accountRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Account service running' });
});

app.use('/accounts', accountRoutes);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => console.log(`Account service running on port ${PORT}`));
