/**
 * Not Found Middleware
 * Handles 404 errors
 */
export function notFound(req, res) {
  res.status(404).json({
    error: 'Route not found',
    path: req.path
  });
}

