import mongoose from 'mongoose';

/**
 * User Model
 */
const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password_hash: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
}, { collection: 'users' });

export const User = mongoose.models.User || mongoose.model('User', userSchema);

