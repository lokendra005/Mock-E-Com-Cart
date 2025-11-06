import express from 'express';
import { productController } from '../controllers/productController.js';

const router = express.Router();

/**
 * Product Routes
 */
router.get('/', productController.getProducts.bind(productController));

export default router;

