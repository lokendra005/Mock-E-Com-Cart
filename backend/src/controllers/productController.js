import { productService } from '../services/productService.js';

/**
 * Product Controller
 * Handles HTTP requests for product operations
 */
export class ProductController {
  /**
   * Get all products
   */
  async getProducts(req, res) {
    try {
      const products = await productService.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  }
}

export const productController = new ProductController();

