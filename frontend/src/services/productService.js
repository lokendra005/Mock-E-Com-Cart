import { apiClient } from './apiClient.js';
import { config } from '../config/index.js';

/**
 * Product Service
 */
export const productService = {
  /**
   * Get all products
   */
  async getProducts() {
    return apiClient.get(config.apiEndpoints.products);
  },
};

