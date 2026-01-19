import { Router } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

router.get('/me', async (req: AuthRequest, res) => {
  res.json({
    success: true,
    data: req.user,
  });
});

export default router;
