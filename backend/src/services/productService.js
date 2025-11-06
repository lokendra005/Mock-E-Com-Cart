import { products as localProducts } from '../data/products.js';
import fetch from 'node-fetch';

/**
 * Product Service
 * Business logic for product operations
 */
export class ProductService {
  constructor() {
    this.productsCache = [...localProducts];
  }

  /**
   * Get all products
   */
  async getProducts() {
    // Use local products by default
    this.productsCache = [...localProducts];
    
    // Optionally use FakeStore API if explicitly enabled and local products are empty
    try {
      if ((process.env.USE_FAKE_API || 'false') === 'true' && localProducts.length === 0) {
        const response = await fetch('https://fakestoreapi.com/products?limit=20');
        if (response.ok) {
          const data = await response.json();
          const mapped = data.map((d) => ({
            id: String(d.id),
            name: d.title,
            price: Number(d.price),
            image: d.image,
            category: d.category
          }));
          this.productsCache = mapped;
          return this.productsCache;
        }
      }
    } catch (error) {
      // Ignore and use local products
      console.error('Error fetching from FakeStore API:', error);
    }
    
    return this.productsCache;
  }

  /**
   * Get product by ID
   */
  getProductById(id) {
    return this.productsCache.find((p) => String(p.id) === String(id));
  }
}

export const productService = new ProductService();

