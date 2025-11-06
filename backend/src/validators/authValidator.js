/**
 * Authentication Validators
 * Input validation for auth endpoints
 */

export function validateSignup(req, res, next) {
  const { name, email, password } = req.body || {};
  
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'name, email, and password are required' });
  }
  
  if (typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ error: 'name must be a non-empty string' });
  }
  
  if (typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'email must be a valid email address' });
  }
  
  if (typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({ error: 'password must be at least 6 characters' });
  }
  
  next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body || {};
  
  if (!email || !password) {
    return res.status(400).json({ error: 'email and password are required' });
  }
  
  next();
}

