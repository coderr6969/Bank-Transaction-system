import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client:', err);
});

/**
 * Verifies database connectivity by executing a lightweight query.
 * @returns {Promise<boolean>} Resolves to true when the database responds.
 */
export async function checkDbConnection() {
  await pool.query('SELECT 1');
  return true;
}

export default pool;
