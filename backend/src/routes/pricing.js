import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({
    data: [
      { name: 'Landing Sprint', price: 1490 },
      { name: 'Growth Website', price: 3900 },
      { name: 'Product Engineering', price: null }
    ]
  });
});

export default router;
