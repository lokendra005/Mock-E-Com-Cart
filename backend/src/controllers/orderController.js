import { orderService } from '../services/orderService.js';
import { cartService } from '../services/cartService.js';

/**
 * Order Controller
 * Handles HTTP requests for order operations
 */
export class OrderController {
  /**
   * Create order (checkout)
   */
  async checkout(req, res) {
    try {
      const { cartItems, name, email } = req.body;
      
      const receipt = await orderService.createOrder({
        userId: req.userId,
        cartItems,
        name,
        email
      });
      
      // Clear cart after successful order
      await cartService.clearCart(req.userId);
      
      res.status(201).json({ receipt });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  /**
   * Get user orders
   */
  async getUserOrders(req, res) {
    try {
      const orders = await orderService.getUserOrders(req.userId);
      res.json({ orders });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch orders' });
    }
  }
}

export const orderController = new OrderController();

