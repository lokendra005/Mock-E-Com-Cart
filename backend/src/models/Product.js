import mongoose from 'mongoose';

/**
 * Product Model (for caching)
 */
const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String },
  image: { type: String }
}, { collection: 'products' });

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);

