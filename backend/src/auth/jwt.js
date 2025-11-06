import jwt from 'jsonwebtoken';

const DEFAULT_SECRET = 'dev_secret_change_me';

export function signToken(payload, expiresIn = '7d') {
  const secret = process.env.JWT_SECRET || DEFAULT_SECRET;
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyToken(token) {
  try {
    const secret = process.env.JWT_SECRET || DEFAULT_SECRET;
    return jwt.verify(token, secret);
  } catch (e) {
    return null;
  }
}

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ')
    ? header.slice('Bearer '.length)
    : null;
  if (!token) {
    req.userId = 'guest';
    return next();
  }
  const decoded = verifyToken(token);
  if (decoded && decoded.userId) {
    req.userId = decoded.userId;
  } else {
    req.userId = 'guest';
  }
  next();
}


