import { cartService } from '../services/cartService.js';

/**
 * Cart Controller
 * Handles HTTP requests for cart operations
 */
export class CartController {
  /**
   * Get cart
   */
  async getCart(req, res) {
    try {
      const cart = await cartService.getCart(req.userId);
      res.json(cart);
    } catch (error) {
      res.status(500).json({ error: 'Failed to get cart' });
    }
  }

  /**
   * Add to cart
   */
  async addToCart(req, res) {
    try {
      const { productId, qty } = req.body;
      const cart = await cartService.addToCart(req.userId, productId, qty);
      res.status(201).json(cart);
    } catch (error) {
      if (error.message.includes('Product not found')) {
        return res.status(404).json({ error: error.message });
      }
      res.status(400).json({ error: error.message });
    }
  }

  /**
   * Remove from cart
   */
  async removeFromCart(req, res) {
    try {
      const { id } = req.params;
      const cart = await cartService.removeFromCart(req.userId, id);
      res.json(cart);
    } catch (error) {
      res.status(500).json({ error: 'Failed to remove from cart' });
    }
  }
}

export const cartController = new CartController();

