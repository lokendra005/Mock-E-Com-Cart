import mongoose from 'mongoose';

/**
 * Cart Model
 */
const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  items: [{
    productId: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 }
  }],
  updated_at: { type: Date, default: Date.now }
}, { collection: 'carts' });

export const Cart = mongoose.models.Cart || mongoose.model('Cart', cartSchema);

