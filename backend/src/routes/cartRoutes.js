import express from 'express';
import { cartController } from '../controllers/cartController.js';
import { validateAddToCart } from '../validators/cartValidator.js';

const router = express.Router();

/**
 * Cart Routes
 */
router.get('/', cartController.getCart.bind(cartController));
router.post('/', validateAddToCart, cartController.addToCart.bind(cartController));
router.delete('/:id', cartController.removeFromCart.bind(cartController));

export default router;

