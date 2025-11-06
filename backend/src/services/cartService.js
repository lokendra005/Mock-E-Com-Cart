import { cartRepository } from '../repositories/cartRepository.js';
import { productService } from './productService.js';

/**
 * Cart Service
 * Business logic for cart operations
 */
export class CartService {
  getProductsCache() {
    // Ensure products are loaded
    if (!productService.productsCache || productService.productsCache.length === 0) {
      productService.getProducts().catch(() => {});
    }
    return productService.productsCache || [];
  }

  /**
   * Get cart with detailed product information
   */
  async getCart(userId) {
    const cart = await cartRepository.getCart(userId);
    const productsCache = this.getProductsCache();
    const detailed = cart.items.map((ci) => {
      const product = productsCache.find((p) => p.id === ci.productId);
      return {
        productId: ci.productId,
        name: product?.name || 'Unknown',
        price: product?.price || 0,
        image: product?.image || null,
        qty: ci.qty,
        subtotal: (product?.price || 0) * ci.qty,
      };
    });
    const total = detailed.reduce((sum, i) => sum + i.subtotal, 0);
    return { items: detailed, total };
  }

  /**
   * Add item to cart
   */
  async addToCart(userId, productId, qty) {
    // Validate product exists
    const productsCache = this.getProductsCache();
    const product = productsCache.find((p) => String(p.id) === String(productId));
    if (!product) {
      throw new Error(`Product not found: ${productId}`);
    }

    // Validate quantity
    const qtyNum = typeof qty === 'string' ? parseInt(qty, 10) : Number(qty);
    if (isNaN(qtyNum) || qtyNum < 1) {
      throw new Error('qty must be a positive number');
    }

    await cartRepository.addItem(userId, String(productId), qtyNum);
    return this.getCart(userId);
  }

  /**
   * Remove item from cart
   */
  async removeFromCart(userId, productId) {
    await cartRepository.removeItem(userId, productId);
    return this.getCart(userId);
  }

  /**
   * Clear cart
   */
  async clearCart(userId) {
    await cartRepository.clearCart(userId);
  }

  /**
   * Update products cache (called by product controller)
   */
  updateProductsCache(products) {
    // Cache is managed by productService
  }
}

export const cartService = new CartService();

