import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import session from 'express-session';
import fs from 'fs';

// Config
import { config } from './config/app.js';
import { connectDB } from './config/database.js';

// Middleware
import { attachUserId } from './middleware/auth.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';

// Routes
import authRoutes from './routes/authRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import checkoutRoutes from './routes/checkoutRoutes.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();

// Ensure data directory exists
try {
  fs.mkdirSync('./data', { recursive: true });
} catch (error) {
  // Directory already exists or error creating it
}

const app = express();

// Middleware
app.use(cors({
  origin: config.corsOrigin,
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

app.use(session({
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: config.sessionCookie
}));

// Attach userId from session
app.use(attachUserId);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/checkout', checkoutRoutes);

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Start server
app.listen(config.port, async () => {
  console.log(`🚀 API server listening on http://localhost:${config.port}`);
  
  // Connect to MongoDB if using mongo persistence
  if (config.persistenceMode === 'mongo') {
    try {
      await connectDB();
    } catch (error) {
      console.error('MongoDB connection failed on startup:', error.message);
    }
  }
});
