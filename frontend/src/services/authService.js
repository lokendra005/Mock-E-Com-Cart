import { apiClient } from './apiClient.js';
import { config } from '../config/index.js';

/**
 * Auth Service
 */
export const authService = {
  /**
   * Get current user
   */
  async getCurrentUser() {
    return apiClient.get(config.apiEndpoints.auth.me);
  },

  /**
   * Login
   */
  async login(email, password, remember = false) {
    return apiClient.post(config.apiEndpoints.auth.login, {
      email,
      password,
      remember,
    });
  },

  /**
   * Signup
   */
  async signup(name, email, password, remember = false) {
    return apiClient.post(config.apiEndpoints.auth.signup, {
      name,
      email,
      password,
      remember,
    });
  },

  /**
   * Logout
   */
  async logout() {
    return apiClient.post(config.apiEndpoints.auth.logout);
  },
};

