import { Router, Request, Response } from 'express';
import { UserModel } from '../models/User';
import { AuthService } from '../services/auth';
import { StripeService } from '../services/stripe';
import { createError } from '../middleware/errorHandler';
import { SubscriptionModel } from '../models/Subscription';

const router = Router();

router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email, senha e nome são obrigatórios' },
      });
    }

    // Verificar se usuário já existe
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email já cadastrado' },
      });
    }

    // Hash da senha
    const password_hash = await AuthService.hashPassword(password);

    // Criar customer no Stripe
    let stripeCustomerId: string | null = null;
    try {
      const customer = await StripeService.createCustomer(email, name);
      stripeCustomerId = customer.id;
    } catch (error) {
      console.error('Erro ao criar customer no Stripe:', error);
      // Continuar mesmo se falhar no Stripe (pode criar depois)
    }

    // Criar usuário
    const user = await UserModel.create({
      email,
      password_hash,
      name,
      stripe_customer_id: stripeCustomerId,
    });

    // Gerar token
    const token = AuthService.generateToken({
      userId: user.id,
      email: user.email,
    });

    res.status(201).json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
      },
    });
  } catch (error: any) {
    console.error('Erro no registro:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao registrar usuário' },
    });
  }
});

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: { message: 'Email e senha são obrigatórios' },
      });
    }

    // Buscar usuário
    const user = await UserModel.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        error: { message: 'Credenciais inválidas' },
      });
    }

    // Verificar senha
    const isValidPassword = await AuthService.comparePassword(
      password,
      user.password_hash
    );
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: { message: 'Credenciais inválidas' },
      });
    }

    // Gerar token
    const token = AuthService.generateToken({
      userId: user.id,
      email: user.email,
    });

    res.json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          created_at: user.created_at,
          updated_at: user.updated_at,
        },
      },
    });
  } catch (error: any) {
    console.error('Erro no login:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao fazer login' },
    });
  }
});

router.post('/logout', async (req: Request, res: Response) => {
  // Com JWT stateless, logout é feito no frontend removendo o token
  // Mas podemos manter este endpoint para consistência
  res.json({
    success: true,
    message: 'Logout realizado com sucesso',
  });
});

router.get('/me', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: { message: 'Token não fornecido' },
      });
    }

    const token = authHeader.substring(7);
    const payload = AuthService.verifyToken(token);

    const user = await UserModel.findById(payload.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { message: 'Usuário não encontrado' },
      });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        name: user.name,
        created_at: user.created_at,
        updated_at: user.updated_at,
      },
    });
  } catch (error: any) {
    res.status(401).json({
      success: false,
      error: { message: error.message || 'Token inválido' },
    });
  }
});

export default router;
