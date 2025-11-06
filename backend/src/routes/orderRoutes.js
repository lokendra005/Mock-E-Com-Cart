import express from 'express';
import { orderController } from '../controllers/orderController.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

/**
 * Order Routes
 */
router.get('/', requireAuth, orderController.getUserOrders.bind(orderController));

export default router;

