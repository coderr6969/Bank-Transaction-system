import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from '../config/db.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Reads schema.sql and executes it idempotently against PostgreSQL.
 */
async function initDatabase() {
  const schemaPath = join(__dirname, 'schema.sql');
  const schemaSql = await readFile(schemaPath, 'utf8');

  await pool.query(schemaSql);
  console.log('Database schema initialized successfully.');
}

try {
  await initDatabase();
} catch (error) {
  console.error('Failed to initialize database schema:', error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
