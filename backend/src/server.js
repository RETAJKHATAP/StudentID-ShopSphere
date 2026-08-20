// backend/src/server.js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const rateLimiter = require('./middleware/rateLimiter');
const healthRoutes = require('./routes/health');
const itemsRoutes = require('./routes/items');

const app = express();

// ===== Security =====
app.use(helmet());

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

app.use(rateLimiter);
app.use(express.json());

// ===== Routes =====
app.use('/', healthRoutes); // GET /health
app.use('/api', itemsRoutes); // GET/POST /api/items

app.get('/', (req, res) => {
  res.json({ message: 'ShopSphere API is running 🚀' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ShopSphere backend running on port ${PORT}`);
  });
}

module.exports = app;
