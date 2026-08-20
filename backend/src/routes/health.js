// backend/src/routes/health.js
// الـ endpoint اللي هيتربط بـ UptimeRobot لمراقبة السيرفر والداتابيز

const express = require('express');
const router = express.Router();
const { testConnection } = require('../config/db');

router.get('/health', async (req, res) => {
  const health = {
    status: 'UP',
    timestamp: new Date().toISOString(),
    uptime_seconds: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    database: 'unknown',
  };

  try {
    await testConnection();
    health.database = 'connected';
    return res.status(200).json(health);
  } catch (err) {
    health.status = 'DEGRADED';
    health.database = 'disconnected';
    health.error = err.message;
    // بيرجع 200 برضه عشان الـ endpoint نفسه شغال، بس بيوضح إن الداتابيز واقعة
    return res.status(200).json(health);
  }
});

module.exports = router;
