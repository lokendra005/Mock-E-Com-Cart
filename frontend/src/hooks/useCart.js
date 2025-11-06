import { useState, useEffect } from 'react';
import { cartService } from '../services/cartService.js';

/**
 * Custom hook for cart operations
 */
export function useCart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await cartService.getCart();
      setCart(data);
    } catch (err) {
      setError(err.message || 'Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId, qty = 1) => {
    try {
      await cartService.addToCart(productId, qty);
      await fetchCart();
    } catch (err) {
      throw new Error(err.message || 'Failed to add to cart');
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await cartService.removeFromCart(productId);
      await fetchCart();
    } catch (err) {
      throw new Error(err.message || 'Failed to remove from cart');
    }
  };

  return {
    cart,
    loading,
    error,
    addToCart,
    removeFromCart,
    refreshCart: fetchCart,
  };
}

