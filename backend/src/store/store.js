import { Cart } from '../db.js';

function createMongoStore() {
  return {
    async getCart(userId = 'guest') {
      try {
        let cart = await Cart.findOne({ userId });
        if (!cart) {
          cart = new Cart({ userId, items: [] });
          await cart.save();
        }
        return { items: cart.items || [] };
      } catch (error) {
        console.error('Error getting cart:', error);
        return { items: [] };
      }
    },
    
    async addToCart(userId, productId, qty) {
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
      } catch (error) {
        console.error('Error adding to cart:', error);
        throw error;
      }
    },
    
    async removeFromCart(userId, productId) {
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
    },
    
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
  };
}

// Keep memory store as fallback
function createMemoryStore() {
  let cartsByUserId = {};
  return {
    async getCart(userId = 'guest') {
      if (!cartsByUserId[userId]) cartsByUserId[userId] = { items: [] };
      return cartsByUserId[userId];
    },
    async addToCart(userId, productId, qty) {
      if (!cartsByUserId[userId]) cartsByUserId[userId] = { items: [] };
      const cart = cartsByUserId[userId];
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
    },
    async removeFromCart(userId, productId) {
      if (!cartsByUserId[userId]) cartsByUserId[userId] = { items: [] };
      cartsByUserId[userId].items = cartsByUserId[userId].items.filter((i) => i.productId !== productId);
    },
    async clearCart(userId) {
      cartsByUserId[userId] = { items: [] };
    }
  };
}

export function createStore({ mode = 'mongo', filePath = './data/cart.json' } = {}) {
  if (mode === 'mongo') {
    return createMongoStore();
  }
  if (mode === 'memory') {
    return createMemoryStore();
  }
  // JSON store removed - using MongoDB
  return createMemoryStore();
}
