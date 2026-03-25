import { Router } from 'express';
import authRoutes from './auth.js';
import blogRoutes from './blog.js';
import pricingRoutes from './pricing.js';
import dashboardRoutes from './dashboard.js';
import leadsRoutes from './leads.js';
import { checkDb } from '../lib/db.js';

const router = Router();

// Lightweight runtime checks so ops can see dependency health quickly.
router.get('/health', async (req, res) => {
  const db = await checkDb();
  res.json({
    status: 'ok',
    checks: { db },
    timestamp: new Date().toISOString()
  });
});

router.use('/auth', authRoutes);
router.use('/blog', blogRoutes);
router.use('/pricing', pricingRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/leads', leadsRoutes);

export default router;
