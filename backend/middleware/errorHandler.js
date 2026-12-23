// Middleware to handle malformed JSON request bodies
function jsonErrorHandler(err, req, res, next) {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Malformed JSON in request body.' });
  }
  return next(err);
}

// Middleware to handle unknown routes (404)
function notFoundHandler(req, res) {
  return res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Central error handler (500 fallback)
function errorHandler(err, req, res, next) {
  console.error('Server error:', err.message);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join('. ') });
  }

  if (err.name === 'CastError') {
    return res.status(404).json({ message: 'Expense record not found.' });
  }

  return res.status(err.statusCode || 500).json({
    message: err.statusCode && err.statusCode < 500 ? err.message : 'Internal server error.',
  });
}

module.exports = {
  jsonErrorHandler,
  notFoundHandler,
  errorHandler,
};
