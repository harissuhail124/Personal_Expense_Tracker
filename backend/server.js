const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const expenseRoutes = require('./routes/expenseRoutes');
const {
  jsonErrorHandler,
  notFoundHandler,
  errorHandler,
} = require('./middleware/errorHandler');

dotenv.config();

const app = express();

// Allowed CORS origins: local Vite dev server and deployed CLIENT_URL
const allowedOrigins = ['http://localhost:5173'];
if (process.env.CLIENT_URL) {
  const clientUrl = process.env.CLIENT_URL.replace(/\/$/, '');
  if (!allowedOrigins.includes(clientUrl)) {
    allowedOrigins.push(clientUrl);
  }
}

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (e.g. Postman, curl, server-to-server)
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/$/, '');
      if (allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json());
app.use(jsonErrorHandler);

// Ensure MongoDB is connected before handling API requests (Vercel serverless safe)
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    return next();
  } catch (err) {
    console.error('Database connection error:', err.message);
    return res.status(500).json({ message: 'Database connection failed.' });
  }
});

// Root health check route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Personal Expense Tracker API is running.',
    endpoints: '/api/expenses',
  });
});

// Expense routes
app.use('/api/expenses', expenseRoutes);

// 404 & central error handlers
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Listen only when executed directly (local dev), not when imported by Vercel
if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to connect to MongoDB:', err.message);
      console.log('Check backend/.env and ensure MONGODB_URI is set.');
      process.exit(1);
    });
}

module.exports = app;
