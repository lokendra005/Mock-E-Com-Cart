import { Cart } from '../models/Cart.js';

/**
 * Cart Repository
 * Data access layer for cart operations
 */
export class CartRepository {
  /**
   * Get cart for user
   */
  async getCart(userId) {
    try {
      let cart = await Cart.findOne({ userId });
      if (!cart) {
        cart = new Cart({ userId, items: [] });
        await cart.save();
      }
      return { items: cart.items || [] };
    } catch (error) {
      console.error('Error getting cart:', error);
      throw error;
    }
  }

  /**
   * Add item to cart
   */
  async addItem(userId, productId, qty) {
    try {
      let cart = await Cart.findOne({ userId });
      if (!cart) {
        cart = new Cart({ userId, items: [] });
      }
      
      const idx = cart.items.findIndex((i) => i.productId === productId);
      if (idx >= 0) {
        const nextQty = cart.items[idx].qty + qty;
        if (nextQty <= 0) {
          cart.items.splice(idx, 1);
        } else {
          cart.items[idx].qty = nextQty;
        }
      } else if (qty > 0) {
        cart.items.push({ productId, qty });
      }
      
      cart.updated_at = new Date();
      await cart.save();
      return cart;
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  }

  /**
   * Remove item from cart
   */
  async removeItem(userId, productId) {
    try {
      const cart = await Cart.findOne({ userId });
      if (cart) {
        cart.items = cart.items.filter((i) => i.productId !== productId);
        cart.updated_at = new Date();
        await cart.save();
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  }

  /**
   * Clear cart
   */
  async clearCart(userId) {
    try {
      const cart = await Cart.findOne({ userId });
      if (cart) {
        cart.items = [];
        cart.updated_at = new Date();
        await cart.save();
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  }
}

export const cartRepository = new CartRepository();

