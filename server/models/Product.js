import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  brand: { type: String, required: true },
  gender: { type: String, required: true },
  category: { type: String, required: true },
  subcategory: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, required: true, min: 0 },
  discountPercentage: { type: Number, required: true, min: 0, max: 100 },
  images: { type: [String], default: [] },
  description: { type: String, default: '' },
  availableSizes: { type: [String], default: [] },
  availableColors: { type: [String], default: [] },
  stock: { type: Number, required: true, min: 0 },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0, min: 0 },
  isNew: { type: Boolean, default: false },
  isSale: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  collectionTags: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true, versionKey: false, suppressReservedKeysWarning: true });

export default mongoose.models.Product || mongoose.model('Product', productSchema);
