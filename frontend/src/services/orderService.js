import { apiClient } from './apiClient.js';
import { config } from '../config/index.js';

/**
 * Order Service
 */
export const orderService = {
  /**
   * Checkout (create order)
   */
  async checkout(cartItems, name, email) {
    return apiClient.post(config.apiEndpoints.checkout, {
      cartItems,
      name,
      email,
    });
  },

  /**
   * Get user orders
   */
  async getOrders() {
    return apiClient.get(config.apiEndpoints.orders);
  },
};

