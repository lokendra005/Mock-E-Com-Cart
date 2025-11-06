import { User } from '../models/User.js';

/**
 * User Repository
 * Data access layer for user operations
 */
export class UserRepository {
  /**
   * Find user by email
   */
  async findByEmail(email) {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      return user ? user.toObject() : null;
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw error;
    }
  }

  /**
   * Find user by ID
   */
  async findById(id) {
    try {
      const user = await User.findOne({ id });
      return user ? user.toObject() : null;
    } catch (error) {
      console.error('Error finding user by id:', error);
      throw error;
    }
  }

  /**
   * Create new user
   */
  async create(userData) {
    try {
      const user = new User({
        id: userData.id,
        name: userData.name,
        email: userData.email.toLowerCase(),
        password_hash: userData.passwordHash,
        created_at: new Date()
      });
      await user.save();
      return user.toObject();
    } catch (error) {
      console.error('Error creating user:', error);
      // Handle duplicate key error
      if (error.code === 11000) {
        if (error.keyPattern?.email) {
          throw new Error('email already exists');
        }
        if (error.keyPattern?.id) {
          throw new Error('User ID already exists');
        }
      }
      throw error;
    }
  }

  /**
   * Check if email exists
   */
  async emailExists(email) {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      return !!user;
    } catch (error) {
      console.error('Error checking email existence:', error);
      return false;
    }
  }
}

export const userRepository = new UserRepository();

