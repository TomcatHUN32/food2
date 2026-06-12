import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true, uppercase: true },
  discount_pct: { type: Number, required: true, min: 0, max: 100 },
  active: { type: Boolean, default: true },
  max_uses: { type: Number, default: null },
  usage_count: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Coupon', couponSchema);
