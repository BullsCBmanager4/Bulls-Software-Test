import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({
    data: [
      { label: 'Open tasks', value: '12', delta: '+3 this week' },
      { label: 'Completion rate', value: '87%', delta: '+9% this month' },
      { label: 'Leads generated', value: '146', delta: '+28 vs previous period' }
    ]
  });
});

export default router;
