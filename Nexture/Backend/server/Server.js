const express = require('express');
const cors = require('cors');
const connectDB = require('./Config/db');
require('dotenv').config({ path: __dirname + '/.env' });
connectDB();
const app = express();
const passport = require('passport');
const session = require('express-session');
const apiLimiter = require('./Middleware/rateLimiter');
const orderRoutes = require('./Routes/orderRoutes');
const { connectRabbitMQ } = require('./Utils/rabbitMQ');
connectRabbitMQ();


// CORS: FRONTEND_URL = comma-separated allowed origins (production domain).
// Localhost dev origins always allowed. Same-origin requests via nginx
// subpaths (/nexture-api, /nexture-admin-api) don't need CORS at all.
const allowedOrigins = [
  ...(process.env.FRONTEND_URL || '').split(',').map((s) => s.trim()).filter(Boolean),
  'http://localhost:3000',
  'http://localhost:3001',
];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
// Behind nginx HTTPS proxy on EC2; harmless for direct local dev.
app.set('trust proxy', 1);
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    // Set COOKIE_SECURE=true on EC2 (HTTPS via nginx); false for local http dev.
    secure: process.env.COOKIE_SECURE === 'true',
    sameSite: process.env.COOKIE_SAMESITE || 'lax',
  },
}));
app.use(passport.initialize());
app.use(passport.session());

app.use(apiLimiter);



app.use('/api/auth', require('./Routes/authRoutes'));
app.use('/api/products', require('./Routes/productRoutes'));
app.use('/api/blogs', require('./Routes/blogRoutes'));
app.use('/api/orders', orderRoutes);

app.use('/graphql', require('./Routes/graphqlRoutes'));

const PORT = process.env.PORT || 6600;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
