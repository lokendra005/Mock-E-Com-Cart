import mongoose from 'mongoose';

// Build MongoDB URI from environment variables or use provided URI
// This function is called when connectDB() is invoked, ensuring dotenv has loaded
function getMongoURI() {
  // If MONGODB_URI is provided directly, use it (password should already be in the string)
  if (process.env.MONGODB_URI) {
    // Check if password needs encoding (if it contains special chars that aren't encoded)
    const uri = process.env.MONGODB_URI;
    // If URI already has @, assume it's properly formatted
    if (uri.includes('@')) {
      return uri;
    }
  }
  
  // Otherwise, build from components
  const MONGODB_USER = process.env.MONGODB_USER || 'lokii005';
  const MONGODB_PASSWORD = process.env.MONGODB_PASSWORD ? encodeURIComponent(process.env.MONGODB_PASSWORD) : '';
  const MONGODB_CLUSTER = process.env.MONGODB_CLUSTER || 'cluster0.tmgp9.mongodb.net';
  const MONGODB_DB = process.env.MONGODB_DB || 'vibecommerce';
  
  if (!MONGODB_PASSWORD) {
    throw new Error('MongoDB password is required. Please set MONGODB_URI or MONGODB_PASSWORD in .env file');
  }
  
  return `mongodb+srv://${MONGODB_USER}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}/${MONGODB_DB}?retryWrites=true&w=majority&appName=Cluster0`;
}

let isConnected = false;

export async function connectDB() {
  if (isConnected) {
    return;
  }

  // Get URI dynamically to ensure env vars are loaded
  const uri = getMongoURI();
  
  // Validate connection string
  if (!uri || !uri.includes('@')) {
    throw new Error('Invalid MongoDB URI. Please check your .env file.');
  }

  // Debug: Log connection details (without password)
  const uriMatch = uri.match(/mongodb\+srv:\/\/([^:]+):([^@]+)@/);
  if (uriMatch) {
    console.log(`🔌 Connecting to MongoDB as: ${uriMatch[1]}`);
  }

  try {
    await mongoose.connect(uri);
    isConnected = true;
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    throw error;
  }
}

export async function disconnectDB() {
  if (!isConnected) {
    return;
  }

  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('MongoDB disconnection error:', error);
  }
}

// User Schema
const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password_hash: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: 'users' });

// Cart Schema
const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  items: [{
    productId: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 }
  }],
  updated_at: { type: Date, default: Date.now }
}, { collection: 'carts' });

// Product Schema (for caching)
const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String },
  image: { type: String }
}, { collection: 'products' });

// Order Schema (for checkout history)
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

export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const Cart = mongoose.models.Cart || mongoose.model('Cart', cartSchema);
export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
export const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);
