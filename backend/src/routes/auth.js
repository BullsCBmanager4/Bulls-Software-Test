import { Router } from 'express';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { query } from '../lib/db.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../lib/token.js';
import { env } from '../config/env.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

const refreshSchema = z.object({
  refreshToken: z.string().min(10)
});

const authPayload = async (user) => {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  const expiresAt = new Date(Date.now() + env.refreshTokenTtlDays * 24 * 60 * 60 * 1000);
  await query(
    `INSERT INTO refresh_tokens (user_id, token, expires_at)
     VALUES ($1, $2, $3)`,
    [user.id, refreshToken, expiresAt]
  );

  return {
    accessToken,
    refreshToken,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  };
};

router.post('/register', async (req, res, next) => {
  try {
    const payload = registerSchema.parse(req.body);

    const existing = await query('SELECT id FROM users WHERE email = $1', [payload.email]);
    if (existing.rowCount) return res.status(409).json({ message: 'Email already exists' });

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const { rows } = await query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'client')
       RETURNING id, name, email, role`,
      [payload.name, payload.email, passwordHash]
    );

    const data = await authPayload(rows[0]);
    return res.status(201).json({ message: 'Registration successful', data });
  } catch (error) {
    error.status = error.status || 400;
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const payload = loginSchema.parse(req.body);
    const { rows } = await query(
      'SELECT id, name, email, role, password_hash FROM users WHERE email = $1',
      [payload.email]
    );
    const user = rows[0];
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(payload.password, user.password_hash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const data = await authPayload(user);
    return res.json({ message: 'Login successful', data });
  } catch (error) {
    error.status = error.status || 400;
    next(error);
  }
});

router.post('/refresh', async (req, res, next) => {
  try {
    const { refreshToken } = refreshSchema.parse(req.body);
    const payload = verifyRefreshToken(refreshToken);

    const tokenRow = await query(
      `SELECT rt.id, rt.expires_at, u.id as user_id, u.name, u.email, u.role
       FROM refresh_tokens rt
       JOIN users u ON u.id = rt.user_id
       WHERE rt.token = $1 AND rt.revoked_at IS NULL`,
      [refreshToken]
    );

    if (!tokenRow.rowCount) return res.status(401).json({ message: 'Refresh token is invalid' });

    const row = tokenRow.rows[0];
    if (new Date(row.expires_at) < new Date() || String(row.user_id) !== String(payload.sub)) {
      return res.status(401).json({ message: 'Refresh token expired' });
    }

    await query('UPDATE refresh_tokens SET revoked_at = NOW() WHERE id = $1', [row.id]);
    const data = await authPayload({ id: row.user_id, name: row.name, email: row.email, role: row.role });

    return res.json({ message: 'Token refreshed', data });
  } catch (error) {
    error.status = 401;
    next(error);
  }
});

router.post('/logout', async (req, res, next) => {
  try {
    const { refreshToken } = refreshSchema.parse(req.body);
    await query('UPDATE refresh_tokens SET revoked_at = NOW() WHERE token = $1', [refreshToken]);
    return res.json({ message: 'Logged out' });
  } catch (error) {
    error.status = 400;
    next(error);
  }
});

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const { rows } = await query('SELECT id, name, email, role FROM users WHERE id = $1', [req.user.sub]);
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    return res.json({ data: rows[0] });
  } catch (error) {
    next(error);
  }
});

export default router;
