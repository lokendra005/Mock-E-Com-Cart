import { authService } from '../services/authService.js';
import { config } from '../config/app.js';

/**
 * Authentication Controller
 * Handles HTTP requests for authentication
 */
export class AuthController {
  /**
   * Get current user
   */
  async getCurrentUser(req, res) {
    try {
      if (!req.session.userId) {
        return res.json({ user: null });
      }
      
      const user = await authService.getUserById(req.session.userId);
      if (!user) {
        return res.json({ user: null });
      }
      
      res.json({ user });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get user' });
    }
  }

  /**
   * Signup
   */
  async signup(req, res) {
    try {
      const { name, email, password, remember } = req.body;
      
      const user = await authService.signup({ name, email, password });
      
      req.session.userId = user.id;
      if (remember) {
        req.session.cookie.maxAge = config.sessionCookie.rememberMeMaxAge;
      }
      
      res.status(201).json({ user });
    } catch (error) {
      console.error('Signup error:', error);
      if (error.message === 'email already exists') {
        return res.status(409).json({ error: error.message });
      }
      res.status(400).json({ error: error.message || 'Signup failed' });
    }
  }

  /**
   * Login
   */
  async login(req, res) {
    try {
      const { email, password, remember } = req.body;
      
      const user = await authService.login({ email, password });
      
      req.session.userId = user.id;
      if (remember) {
        req.session.cookie.maxAge = config.sessionCookie.rememberMeMaxAge;
      }
      
      res.json({ user });
    } catch (error) {
      console.error('Login error:', error);
      if (error.message === 'invalid credentials') {
        return res.status(401).json({ error: error.message });
      }
      res.status(400).json({ error: error.message || 'Login failed' });
    }
  }

  /**
   * Logout
   */
  logout(req, res) {
    req.session.destroy(() => {
      res.json({ ok: true });
    });
  }
}

export const authController = new AuthController();

