import { Router } from 'express';
import { z } from 'zod';

const router = Router();

const leadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().min(2),
  projectType: z.string().min(2),
  budget: z.string().min(1),
  details: z.string().min(10)
});

router.post('/', (req, res, next) => {
  try {
    const lead = leadSchema.parse(req.body);
    res.status(201).json({
      message: 'Lead captured successfully',
      data: { id: `lead_${Date.now()}`, ...lead }
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
});

export default router;
