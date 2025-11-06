import { orderRepository } from '../repositories/orderRepository.js';
import { productService } from './productService.js';

/**
 * Order Service
 * Business logic for order operations
 */
export class OrderService {
  getProductsCache() {
    // Ensure products are loaded
    if (!productService.productsCache || productService.productsCache.length === 0) {
      productService.getProducts().catch(() => {});
    }
    return productService.productsCache || [];
  }

  /**
   * Create order from cart items
   */
  async createOrder({ userId, cartItems, name, email }) {
    if (!Array.isArray(cartItems) || !name || !email) {
      throw new Error('cartItems[], name, and email are required');
    }

    // Calculate order details
    const productsCache = this.getProductsCache();
    const detailed = cartItems.map((ci) => {
      const product = productsCache.find((p) => p.id === ci.productId);
      const price = product?.price || 0;
      return {
        productId: ci.productId,
        name: product?.name || `Product ${ci.productId}`,
        price,
        qty: ci.qty,
        subtotal: price * ci.qty
      };
    });

    const total = detailed.reduce((sum, i) => sum + i.subtotal, 0);
    const timestamp = new Date().toISOString();
    const orderId = `rcpt_${Date.now()}`;

    // Save order
    await orderRepository.create({
      id: orderId,
      userId,
      name,
      email,
      items: detailed,
      total,
      currency: 'USD',
      timestamp
    });

    return {
      id: orderId,
      name,
      email,
      total,
      currency: 'USD',
      timestamp,
      items: detailed,
    };
  }

  /**
   * Get user orders
   */
  async getUserOrders(userId) {
    return orderRepository.findByUserId(userId);
  }

  /**
   * Get order by ID
   */
  async getOrderById(orderId) {
    return orderRepository.findById(orderId);
  }

  /**
   * Update products cache (called by product controller)
   */
  updateProductsCache(products) {
    // Cache is managed by productService
  }
}

export const orderService = new OrderService();

