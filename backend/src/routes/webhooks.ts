import { Router, Request, Response } from 'express';
import { getStripeInstance } from '../services/stripe';
import { SubscriptionModel } from '../models/Subscription';
import { UserModel } from '../models/User';
import { mapStripeStatusToDbStatus } from '../utils/stripe';

const router = Router();

router.post('/stripe', async (req: Request, res: Response) => {
  // Verificar se Stripe está configurado
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(503).json({
      success: false,
      error: { message: 'Stripe não está configurado' },
    });
  }

  const sig = req.headers['stripe-signature'] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    // req.body já está como Buffer por causa do express.raw()
    const body = req.body as Buffer;
    const stripe = getStripeInstance();
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      webhookSecret
    );
  } catch (err: any) {
    console.error('Erro ao verificar webhook:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as any;
        const userId = session.metadata?.userId;

        if (!userId) {
          console.error('userId não encontrado no metadata da sessão');
          break;
        }

        // Buscar subscription do Stripe
        const subscriptionId = session.subscription;
        if (!subscriptionId) {
          console.error('Subscription ID não encontrado na sessão');
          break;
        }

        const stripe = getStripeInstance();
        const stripeSubscription = (await stripe.subscriptions.retrieve(subscriptionId)) as any;
        const customerId = stripeSubscription.customer as string;

        // Buscar plano pelo price ID
        const priceId = stripeSubscription.items?.data?.[0]?.price?.id;
        if (!priceId) {
          console.error('Price ID não encontrado na subscription');
          break;
        }

        const plans = await SubscriptionModel.getAllPlans();
        const plan = plans.find((p) => p.stripe_price_id === priceId);

        if (!plan) {
          console.error('Plano não encontrado para price ID:', priceId);
          break;
        }

        // Criar ou atualizar assinatura
        const dbStatus = mapStripeStatusToDbStatus(stripeSubscription.status);
        const existingSubscription = await SubscriptionModel.findByUserId(userId);
        if (existingSubscription) {
          await SubscriptionModel.update({
            id: existingSubscription.id,
            stripe_subscription_id: subscriptionId,
            status: dbStatus,
            current_period_end: stripeSubscription.current_period_end
              ? new Date(stripeSubscription.current_period_end * 1000)
              : null,
          });
        } else {
          await SubscriptionModel.create({
            user_id: userId,
            stripe_customer_id: customerId,
            stripe_subscription_id: subscriptionId,
            status: dbStatus,
            plan_id: plan.id,
            current_period_end: stripeSubscription.current_period_end
              ? new Date(stripeSubscription.current_period_end * 1000)
              : null,
          });
        }

        // Atualizar stripe_customer_id no usuário se necessário
        const user = await UserModel.findById(userId);
        if (user && !user.stripe_customer_id) {
          await UserModel.updateStripeCustomerId(userId, customerId);
        }

        break;
      }

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as any;
        const subscriptionId = subscription.id;

        const dbSubscription = await SubscriptionModel.findByStripeSubscriptionId(
          subscriptionId
        );

        if (dbSubscription) {
          const dbStatus = mapStripeStatusToDbStatus(subscription.status);
          await SubscriptionModel.update({
            id: dbSubscription.id,
            status: dbStatus,
            current_period_end: subscription.current_period_end
              ? new Date(subscription.current_period_end * 1000)
              : null,
          });
        }

        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as any;
        const subscriptionId = invoice.subscription;

        if (subscriptionId) {
          const stripe = getStripeInstance();
        const stripeSubscription = (await stripe.subscriptions.retrieve(subscriptionId)) as any;
          const dbSubscription = await SubscriptionModel.findByStripeSubscriptionId(
            subscriptionId
          );

          if (dbSubscription) {
            const dbStatus = mapStripeStatusToDbStatus(stripeSubscription.status);
            await SubscriptionModel.update({
              id: dbSubscription.id,
              status: dbStatus,
              current_period_end: stripeSubscription.current_period_end
                ? new Date(stripeSubscription.current_period_end * 1000)
                : null,
            });
          }
        }

        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as any;
        const subscriptionId = invoice.subscription;

        if (subscriptionId) {
          const dbSubscription = await SubscriptionModel.findByStripeSubscriptionId(
            subscriptionId
          );

          if (dbSubscription) {
            await SubscriptionModel.update({
              id: dbSubscription.id,
              status: 'past_due',
            });
          }
        }

        break;
      }

      default:
        console.log(`Evento não tratado: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error('Erro ao processar webhook:', error);
    res.status(500).json({ error: 'Erro ao processar webhook' });
  }
});

export default router;
