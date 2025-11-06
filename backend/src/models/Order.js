import mongoose from 'mongoose';

/**
 * Order Model
 */
const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  userId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  items: [{
    productId: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true },
    subtotal: { type: Number, required: true }
  }],
  total: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  timestamp: { type: Date, default: Date.now, index: true }
}, { collection: 'orders', timestamps: true });

export const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

