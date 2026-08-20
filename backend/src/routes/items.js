// backend/src/routes/items.js
// راوت بسيط بيثبت إن الـ backend شغال Read + Write على الداتابيز
// (مؤقت للمرحلة 0 - عشان نتأكد إن الاتصال شغال؛ هيتوسع لاحقًا بالـ products الحقيقية)

const express = require('express');
const router = express.Router();
const { pool } = require('../config/db');

// إنشاء الجدول لو مش موجود (بيتنفذ مرة واحدة وقت الحاجة)
async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS health_check_items (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
}

router.get('/items', async (req, res) => {
  try {
    await ensureTable();
    const result = await pool.query(
      'SELECT * FROM health_check_items ORDER BY id DESC LIMIT 20'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/items', async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });

  try {
    await ensureTable();
    const result = await pool.query(
      'INSERT INTO health_check_items (name) VALUES ($1) RETURNING *',
      [name]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
