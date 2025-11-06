import express from 'express';
import { orderController } from '../controllers/orderController.js';
import { validateCheckout } from '../validators/cartValidator.js';

const router = express.Router();

/**
 * Checkout Routes
 */
router.post('/', validateCheckout, orderController.checkout.bind(orderController));

export default router;

