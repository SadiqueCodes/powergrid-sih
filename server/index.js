require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { createServer } = require('http');
const { Server } = require('socket.io');
const path = require('path');

const logger = require('./utils/logger');
const { connectRedis } = require('./config/redis');
const { startEmailMonitoring } = require('./services/emailMonitoring');
const { initializeAI } = require('./services/aiService');

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' 
      ? ['https://powergrid-helpdesk.com'] 
      : ['http://localhost:3000', 'http://localhost:19006'],
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;

// Rate limiting
const limiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW || 15) * 60 * 1000,
  max: process.env.RATE_LIMIT_MAX || 100,
  message: {
    error: 'Too many requests from this IP, please try again later.',
    message_hi: 'इस IP से बहुत सारे अनुरोध, कृपया बाद में पुनः प्रयास करें।'
  }
});

// Middleware
app.use(helmet());
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));
app.use(cors());
app.use(limiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'POWERGRID Smart Helpdesk API is running',
    message_hi: 'POWERGRID स्मार्ट हेल्पडेस्क API चल रहा है'
  });
});

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/tickets', require('./routes/tickets'));
app.use('/api/users', require('./routes/users'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/knowledge', require('./routes/knowledge'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/integrations', require('./routes/integrations'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/admin', require('./routes/admin'));

// Socket.IO for real-time communication
io.on('connection', (socket) => {
  logger.info(`User connected: ${socket.id}`);
  
  socket.on('join_room', (room) => {
    socket.join(room);
    logger.info(`User ${socket.id} joined room ${room}`);
  });
  
  socket.on('leave_room', (room) => {
    socket.leave(room);
    logger.info(`User ${socket.id} left room ${room}`);
  });
  
  socket.on('disconnect', () => {
    logger.info(`User disconnected: ${socket.id}`);
  });
});

// Make io available to routes
app.set('socketio', io);

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message_hi: 'कुछ गलत हुआ!',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message_hi: 'रूट नहीं मिला'
  });
});

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/powergrid_helpdesk')
  .then(() => {
    logger.info('Connected to MongoDB');
    // Initialize services after DB connection
    initializeServices();
  })
  .catch(err => {
    logger.error('MongoDB connection error:', err);
    process.exit(1);
  });

// Initialize additional services
async function initializeServices() {
  try {
    await connectRedis();
    await initializeAI();
    startEmailMonitoring();
    logger.info('All services initialized successfully');
  } catch (error) {
    logger.error('Service initialization error:', error);
  }
}

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  server.close(() => {
    mongoose.connection.close();
    process.exit(0);
  });
});

server.listen(PORT, () => {
  logger.info(`🚀 POWERGRID Smart Helpdesk Server running on port ${PORT}`);
  logger.info(`📝 API Documentation: http://localhost:${PORT}/health`);
});