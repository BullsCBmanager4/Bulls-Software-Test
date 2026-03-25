import { Router } from 'express';
import { z } from 'zod';
import { query } from '../lib/db.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

const postSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  category: z.string().min(2),
  excerpt: z.string().min(10),
  content: z.string().min(20),
  published: z.boolean().default(true)
});

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT id, title, slug, category, excerpt, content, published, created_at
       FROM blog_posts
       WHERE published = true
       ORDER BY created_at DESC`
    );
    res.json({ data: rows });
  } catch (error) {
    next(error);
  }
});

router.post('/', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const payload = postSchema.parse(req.body);
    const { rows } = await query(
      `INSERT INTO blog_posts (title, slug, category, excerpt, content, published, author_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, title, slug, category, excerpt, content, published, created_at`,
      [payload.title, payload.slug, payload.category, payload.excerpt, payload.content, payload.published, req.user.sub]
    );
    res.status(201).json({ message: 'Post created', data: rows[0] });
  } catch (error) {
    error.status = error.status || 400;
    next(error);
  }
});

router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const payload = postSchema.parse(req.body);
    const { rows } = await query(
      `UPDATE blog_posts
       SET title = $1, slug = $2, category = $3, excerpt = $4, content = $5, published = $6, updated_at = NOW()
       WHERE id = $7
       RETURNING id, title, slug, category, excerpt, content, published, updated_at`,
      [payload.title, payload.slug, payload.category, payload.excerpt, payload.content, payload.published, req.params.id]
    );
    if (!rows.length) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Post updated', data: rows[0] });
  } catch (error) {
    error.status = error.status || 400;
    next(error);
  }
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const result = await query('DELETE FROM blog_posts WHERE id = $1', [req.params.id]);
    if (!result.rowCount) return res.status(404).json({ message: 'Post not found' });
    res.json({ message: 'Post deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
