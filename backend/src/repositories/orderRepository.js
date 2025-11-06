import { Order } from '../models/Order.js';

/**
 * Order Repository
 * Data access layer for order operations
 */
export class OrderRepository {
  /**
   * Create order
   */
  async create(orderData) {
    try {
      const order = new Order({
        orderId: orderData.id,
        userId: orderData.userId,
        name: orderData.name,
        email: orderData.email,
        items: orderData.items,
        total: orderData.total,
        currency: orderData.currency || 'USD',
        timestamp: orderData.timestamp ? new Date(orderData.timestamp) : new Date()
      });
      await order.save();
      return order.toObject();
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  /**
   * Get orders for user
   */
  async findByUserId(userId) {
    try {
      const orders = await Order.find({ userId })
        .sort({ timestamp: -1 })
        .lean();
      return orders.map(order => ({
        id: order.orderId,
        name: order.name,
        email: order.email,
        total: order.total,
        currency: order.currency,
        timestamp: order.timestamp,
        items: order.items
      }));
    } catch (error) {
      console.error('Error fetching user orders:', error);
      throw error;
    }
  }

  /**
   * Get order by ID
   */
  async findById(orderId) {
    try {
      const order = await Order.findOne({ orderId }).lean();
      if (!order) return null;
      return {
        id: order.orderId,
        userId: order.userId,
        name: order.name,
        email: order.email,
        total: order.total,
        currency: order.currency,
        timestamp: order.timestamp,
        items: order.items
      };
    } catch (error) {
      console.error('Error fetching order:', error);
      return null;
    }
  }

  /**
   * Get all orders (admin)
   */
  async findAll(limit = 100) {
    try {
      const orders = await Order.find()
        .sort({ timestamp: -1 })
        .limit(limit)
        .lean();
      return orders.map(order => ({
        id: order.orderId,
        userId: order.userId,
        name: order.name,
        email: order.email,
        total: order.total,
        currency: order.currency,
        timestamp: order.timestamp,
        items: order.items
      }));
    } catch (error) {
      console.error('Error fetching all orders:', error);
      return [];
    }
  }
}

export const orderRepository = new OrderRepository();

