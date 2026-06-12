import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  phone: { type: String, default: '' },
  role: { type: String, enum: ['customer', 'admin', 'courier'], default: 'customer' },
  default_address: { type: String, default: '' },
  points: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
