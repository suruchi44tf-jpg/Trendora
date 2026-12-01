import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  size: { type: String, required: true },
  color: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
}, { _id: false });

const addressSchema = new mongoose.Schema({
  phone: { type: String, default: '' },
  address: { type: String, default: '' },
  apartment: { type: String, default: '' },
  city: { type: String, default: '' },
  state: { type: String, default: '' },
  pincode: { type: String, default: '' },
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true, maxlength: 160 },
  passwordHash: { type: String, required: true, select: false },
  cart: { type: [cartItemSchema], default: [] },
  wishlist: { type: [String], default: [] },
  recentlyViewed: { type: [String], default: [] },
  savedAddress: { type: addressSchema, default: () => ({}) },
}, { timestamps: true, versionKey: false });

export default mongoose.models.User || mongoose.model('User', userSchema);
