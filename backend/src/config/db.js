// backend/src/config/db.js
// الاتصال بقاعدة بيانات Supabase (PostgreSQL) عن طريق connection pool
// كل الإعدادات الحساسة بتيجي من environment variables، مفيش أي secret مكتوب هنا

const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
  console.warn('⚠️  DATABASE_URL is not set. Backend will not be able to reach the database.');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === 'production'
      ? { rejectUnauthorized: false } // مطلوب مع Supabase على production
      : false,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle Postgres client', err);
});

async function testConnection() {
  const client = await pool.connect();
  try {
    const result = await client.query('SELECT NOW()');
    return result.rows[0];
  } finally {
    client.release();
  }
}

module.exports = { pool, testConnection };
