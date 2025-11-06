/**
 * Cart Validators
 * Input validation for cart endpoints
 */

export function validateAddToCart(req, res, next) {
  const { productId, qty } = req.body || {};
  
  if (!productId) {
    return res.status(400).json({ error: 'productId is required' });
  }
  
  const qtyNum = typeof qty === 'string' ? parseInt(qty, 10) : Number(qty);
  if (isNaN(qtyNum) || qtyNum < 1) {
    return res.status(400).json({ error: 'qty must be a positive number' });
  }
  
  next();
}

export function validateCheckout(req, res, next) {
  const { cartItems, name, email } = req.body || {};
  
  if (!Array.isArray(cartItems)) {
    return res.status(400).json({ error: 'cartItems must be an array' });
  }
  
  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'name is required and must be a string' });
  }
  
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'email is required and must be a valid email' });
  }
  
  next();
}

