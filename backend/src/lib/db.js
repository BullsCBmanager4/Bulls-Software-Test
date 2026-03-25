import pg from 'pg';
import { env } from '../config/env.js';

const { Pool } = pg;

export const db = env.databaseUrl
  ? new Pool({ connectionString: env.databaseUrl })
  : null;

export const query = async (text, params = []) => {
  if (!db) {
    const err = new Error('DATABASE_URL not configured');
    err.status = 500;
    throw err;
  }
  return db.query(text, params);
};

export const checkDb = async () => {
  if (!db) return { ok: false, reason: 'DATABASE_URL not configured' };
  try {
    await db.query('SELECT 1');
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error.message };
  }
};
