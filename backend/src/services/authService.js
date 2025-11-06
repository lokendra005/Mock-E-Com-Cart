import bcrypt from 'bcryptjs';
import { userRepository } from '../repositories/userRepository.js';

/**
 * Authentication Service
 * Business logic for authentication operations
 */
export class AuthService {
  /**
   * Register new user
   */
  async signup({ name, email, password }) {
    if (!name || !email || !password) {
      throw new Error('name, email, and password are required');
    }

    const existing = await userRepository.emailExists(email);
    if (existing) {
      throw new Error('email already exists');
    }

    const id = email.toLowerCase();
    const passwordHash = await bcrypt.hash(password, 10);
    
    const user = await userRepository.create({
      id,
      name,
      email,
      passwordHash
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }

  /**
   * Login user
   */
  async login({ email, password }) {
    if (!email || !password) {
      throw new Error('email and password are required');
    }

    try {
      const user = await userRepository.findByEmail(email);
      if (!user) {
        console.log(`Login attempt failed: User not found for email: ${email}`);
        throw new Error('invalid credentials');
      }

      if (!user.password_hash) {
        console.log(`Login attempt failed: No password hash for user: ${email}`);
        throw new Error('invalid credentials');
      }

      const isValid = await bcrypt.compare(password, user.password_hash);
      if (!isValid) {
        console.log(`Login attempt failed: Invalid password for email: ${email}`);
        throw new Error('invalid credentials');
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email
      };
    } catch (error) {
      // Re-throw if it's already our custom error
      if (error.message === 'invalid credentials') {
        throw error;
      }
      // Log unexpected errors
      console.error('Login error:', error);
      throw new Error('Login failed. Please try again.');
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(id) {
    const user = await userRepository.findById(id);
    if (!user) {
      return null;
    }
    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }
}

export const authService = new AuthService();

