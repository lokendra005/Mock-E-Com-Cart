import mongoose from 'mongoose';

/**
 * Authentication Middleware
 * Extracts user ID from session
 */
export function attachUserId(req, res, next) {
  req.userId = req.session?.userId || 'guest';
  next();
}

/**
 * Require authentication middleware
 */
export function requireAuth(req, res, next) {
  if (!req.session?.userId || req.userId === 'guest') {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
}

/**
 * Ensure database is connected
 */
export async function ensureDBConnected(req, res, next) {
  const readyState = mongoose.connection.readyState;
  // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  if (readyState === 0) {
    // Try to wait a bit for connection if it's in progress
    if (readyState === 2) {
      // Connection in progress, wait a bit
      await new Promise(resolve => setTimeout(resolve, 100));
      if (mongoose.connection.readyState === 1) {
        return next();
      }
    }
    return res.status(503).json({ error: 'Database not connected. Please try again.' });
  }
  next();
}

