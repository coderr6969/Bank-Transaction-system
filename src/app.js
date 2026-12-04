import express from 'express';
import { checkDbConnection } from './config/db.js';

const app = express();

app.use(express.json());

app.get('/health', async (_req, res) => {
  try {
    await checkDbConnection();
    return res.status(200).json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error('Health check failed:', error);
    return res.status(503).json({ status: 'error', database: 'disconnected' });
  }
});

export default app;
