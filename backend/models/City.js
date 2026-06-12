import mongoose from 'mongoose';

const citySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  delivery_fee: { type: Number, required: true, default: 0, min: 0 },
  free_delivery_threshold: { type: Number, default: 0, min: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.model('City', citySchema);
