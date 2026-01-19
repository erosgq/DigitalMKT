import { Router, Request, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { SubscriptionModel } from '../models/Subscription';
import { UserModel } from '../models/User';
import { StripeService } from '../services/stripe';

const router = Router();

// Listar todos os planos (rota pública - não requer autenticação)
router.get('/plans', async (req: Request, res: Response) => {
  try {
    const plans = await SubscriptionModel.getAllPlans();
    res.json(plans);
  } catch (error: any) {
    console.error('Erro ao buscar planos:', error);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      error: { 
        message: 'Erro ao buscar planos',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      },
    });
  }
});

// Rotas protegidas (requerem autenticação)
router.use(authenticate);

// Obter assinatura atual do usuário
router.get('/me', async (req: AuthRequest, res: Response) => {
  try {
    const subscription = await SubscriptionModel.findByUserId(req.user!.id);
    if (!subscription) {
      return res.json(null);
    }
    res.json(subscription);
  } catch (error: any) {
    console.error('Erro ao buscar assinatura:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao buscar assinatura' },
    });
  }
});

// Criar sessão de checkout
router.post('/create-checkout', async (req: AuthRequest, res: Response) => {
  try {
    const { planId } = req.body;

    if (!planId) {
      return res.status(400).json({
        success: false,
        error: { message: 'Plan ID é obrigatório' },
      });
    }

    // Buscar plano
    const plan = await SubscriptionModel.findPlanById(planId);
    if (!plan) {
      return res.status(404).json({
        success: false,
        error: { message: 'Plano não encontrado' },
      });
    }

    // Buscar usuário
    const user = await UserModel.findById(req.user!.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: { message: 'Usuário não encontrado' },
      });
    }

    // Garantir que usuário tem customer ID no Stripe
    let customerId = user.stripe_customer_id;
    if (!customerId) {
      const customer = await StripeService.createCustomer(user.email, user.name);
      customerId = customer.id;
      await UserModel.updateStripeCustomerId(user.id, customerId);
    }

    // Criar sessão de checkout
    const session = await StripeService.createCheckoutSession(
      customerId,
      plan.stripe_price_id,
      user.id
    );

    res.json({
      success: true,
      data: {
        url: session.url,
      },
    });
  } catch (error: any) {
    console.error('Erro ao criar checkout:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao criar sessão de checkout' },
    });
  }
});

// Criar sessão do portal do cliente
router.post('/portal', async (req: AuthRequest, res: Response) => {
  try {
    const user = await UserModel.findById(req.user!.id);
    if (!user || !user.stripe_customer_id) {
      return res.status(404).json({
        success: false,
        error: { message: 'Cliente Stripe não encontrado' },
      });
    }

    const session = await StripeService.createCustomerPortalSession(
      user.stripe_customer_id
    );

    res.json({
      success: true,
      data: {
        url: session.url,
      },
    });
  } catch (error: any) {
    console.error('Erro ao criar portal:', error);
    res.status(500).json({
      success: false,
      error: { message: 'Erro ao criar sessão do portal' },
    });
  }
});

export default router;
