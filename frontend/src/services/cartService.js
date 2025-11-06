import { apiClient } from './apiClient.js';
import { config } from '../config/index.js';

/**
 * Cart Service
 */
export const cartService = {
  /**
   * Get cart
   */
  async getCart() {
    return apiClient.get(config.apiEndpoints.cart);
  },

  /**
   * Add item to cart
   */
  async addToCart(productId, qty) {
    return apiClient.post(config.apiEndpoints.cart, { productId, qty });
  },

  /**
   * Remove item from cart
   */
  async removeFromCart(productId) {
    return apiClient.delete(`${config.apiEndpoints.cart}/${productId}`);
  },
};

