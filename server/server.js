require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const mongoSanitize = require('express-mongo-sanitize');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const publicRoutes = require('./routes/public');
const enquiriesRoutes = require('./routes/enquiries');
const referralsRoutes = require('./routes/referrals');
const Property = require('./models/Property');

const app = express();

app.use((req, res, next) => {
  if (process.env.SITE_ENV === 'staging') {
    res.setHeader('X-Robots-Tag', 'noindex');
  }
  next();
});

if (process.env.NODE_ENV === 'production') {
  const requiredEnvs = [
    'MONGODB_URI', // also support MONGO_URI below
    'CLIENT_ORIGIN',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET'
  ];
  
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("FATAL ERROR: JWT_SECRET must be at least 32 characters in production.");
    process.exit(1);
  }

  // Handle MONGO_URI vs MONGODB_URI
  if (!process.env.MONGODB_URI && !process.env.MONGO_URI) {
    console.error("FATAL ERROR: MONGODB_URI is missing.");
    process.exit(1);
  }

  requiredEnvs.slice(1).forEach(env => {
    if (!process.env[env]) {
      console.error(`FATAL ERROR: ${env} is missing.`);
      process.exit(1);
    }
  });
}

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.CLIENT_ORIGIN 
    : [process.env.CLIENT_ORIGIN || 'http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173', 'http://127.0.0.1:5174'],
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(mongoSanitize());

const { globalLimiter } = require('./middleware/rateLimit');

// Trust proxy to get correct IP behind Vercel/Render
const trustProxyHops = parseInt(process.env.TRUST_PROXY_HOPS || '1', 10);
app.set('trust proxy', trustProxyHops);

if (process.env.NODE_ENV === 'production') {
  app.use((req, res, next) => {
    console.log(`[Prod IP Log] Path: ${req.path}, IP: ${req.ip}, IPs: ${JSON.stringify(req.ips)}`);
    next();
  });
}

// Health check (before rate limiters so Render/uptime probes always get a fast response)
app.get('/api/health', (req, res) => {
  const dbReady = mongoose.connection.readyState === 1;
  res.status(dbReady ? 200 : 503).json({
    ok: dbReady,
    dbState: mongoose.connection.readyState
  });
});

app.use(globalLimiter);

const uploadRoutes = require('./routes/upload');

// CSRF Protection Middleware
const csrfProtection = (req, res, next) => {
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const xRequestedWith = req.headers['x-requested-with'];
    if (xRequestedWith !== 'XMLHttpRequest') {
      return res.status(403).json({ success: false, message: 'CSRF validation failed: Missing or invalid X-Requested-With header' });
    }
    const origin = req.headers.origin || req.headers.referer;
    
    let allowedOrigins = [];
    if (process.env.NODE_ENV === 'production') {
      allowedOrigins = [process.env.CLIENT_ORIGIN];
    } else {
      allowedOrigins = [
        process.env.CLIENT_ORIGIN,
        'http://localhost:5173',
        'http://localhost:5174',
        'http://127.0.0.1:5173',
        'http://127.0.0.1:5174'
      ].filter(Boolean);
    }
    
    const isOriginAllowed = allowedOrigins.some(allowed => origin && origin.startsWith(allowed));

    if (!isOriginAllowed) {
      return res.status(403).json({ success: false, message: 'CSRF validation failed: Invalid Origin/Referer' });
    }
  }
  next();
};

app.use('/api', csrfProtection);

// Fail fast with 503 JSON when MongoDB is unavailable instead of hanging on query buffering
const ensureDbConnected = async (req, res, next) => {
  if (mongoose.connection.readyState === 1) return next();
  if (mongoose.connection.readyState === 0) {
    connectDatabase();
  }
  const deadline = Date.now() + 3000;
  while (mongoose.connection.readyState === 2 && Date.now() < deadline) {
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  if (mongoose.connection.readyState === 1) return next();
  return res.status(503).json({
    success: false,
    message: 'Database temporarily unavailable. Please try again shortly.'
  });
};

app.use('/api', ensureDbConnected);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/upload', uploadRoutes); // Use it under admin
app.use('/api/public', publicRoutes);
app.use('/api/enquiries', enquiriesRoutes);
app.use('/api/referrals', referralsRoutes);

// Custom Error Handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack
  });
});

// Database and Server
const PORT = process.env.PORT || 5000;
const dbUri = process.env.NODE_ENV === 'production' 
  ? (process.env.MONGODB_URI || process.env.MONGO_URI)
  : (process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/pinkrealty');

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.warn('Mongoose disconnected from MongoDB');
});

let isConnecting = false;

async function connectDatabase() {
  if (isConnecting || mongoose.connection.readyState === 1) return;
  isConnecting = true;
  try {
    await mongoose.connect(dbUri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 20000,
    });
    console.log('Connected to MongoDB');
    Property.resequenceReferences().catch(err => {
      console.error('Property resequence error:', err);
    });
  } catch (err) {
    console.error('MongoDB connection error:', err);
    setTimeout(connectDatabase, 10000);
  } finally {
    isConnecting = false;
  }
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDatabase();
});

module.exports = app;
