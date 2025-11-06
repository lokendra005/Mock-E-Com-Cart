/**
 * Application Configuration
 */

export const config = {
  apiBaseUrl: import.meta.env.VITE_API_BASE || 'http://localhost:4000',
  apiEndpoints: {
    products: '/api/products',
    cart: '/api/cart',
    checkout: '/api/checkout',
    orders: '/api/orders',
    auth: {
      me: '/api/auth/me',
      login: '/api/auth/login',
      signup: '/api/auth/signup',
      logout: '/api/auth/logout',
    },
  },
  pagination: {
    itemsPerPage: 12,
  },
  theme: {
    default: 'light',
    storageKey: 'vibecommerce-theme',
  },
};

