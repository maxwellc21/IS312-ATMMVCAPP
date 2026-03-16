import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Transaction DB connected');
  } catch (error) {
    console.error('Transaction DB connection error:', error.message);
    process.exit(1);
  }
};
