import mongoose from 'mongoose';

const accountSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true },
    holderName: { type: String, required: true },
    accountNumber: { type: String, required: true, unique: true },
    balance: { type: Number, default: 0, min: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('Account', accountSchema);
