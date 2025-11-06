import mongoose from 'mongoose';

/**
 * Database Configuration
 * Handles MongoDB connection and disconnection
 */

let isConnected = false;

/**
 * Build MongoDB URI from environment variables
 */
function getMongoURI() {
  if (process.env.MONGODB_URI) {
    const uri = process.env.MONGODB_URI;
    if (uri.includes('@')) {
      return uri;
    }
  }
  
  const MONGODB_USER = process.env.MONGODB_USER || 'lokii005';
  const MONGODB_PASSWORD = process.env.MONGODB_PASSWORD ? encodeURIComponent(process.env.MONGODB_PASSWORD) : '';
  const MONGODB_CLUSTER = process.env.MONGODB_CLUSTER || 'cluster0.tmgp9.mongodb.net';
  const MONGODB_DB = process.env.MONGODB_DB || 'vibecommerce';
  
  if (!MONGODB_PASSWORD) {
    throw new Error('MongoDB password is required. Please set MONGODB_URI or MONGODB_PASSWORD in .env file');
  }
  
  return `mongodb+srv://${MONGODB_USER}:${MONGODB_PASSWORD}@${MONGODB_CLUSTER}/${MONGODB_DB}?retryWrites=true&w=majority&appName=Cluster0`;
}

/**
 * Connect to MongoDB
 */
export async function connectDB() {
  if (isConnected) {
    return;
  }

  const uri = getMongoURI();
  
  if (!uri || !uri.includes('@')) {
    throw new Error('Invalid MongoDB URI. Please check your .env file.');
  }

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

/**
 * Disconnect from MongoDB
 */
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

export { isConnected };

