import Stripe from 'stripe';

// Inicialização lazy - só cria quando necessário
let stripeInstance: Stripe | null = null;

function getStripe(): Stripe {
  if (!stripeInstance) {
    const apiKey = process.env.STRIPE_SECRET_KEY;
    if (!apiKey) {
      throw new Error(
        'STRIPE_SECRET_KEY não está configurada. Configure no arquivo .env para usar funcionalidades do Stripe.'
      );
    }
    stripeInstance = new Stripe(apiKey, {
      apiVersion: '2025-12-15.clover',
    });
  }
  return stripeInstance;
}

export const StripeService = {
  async createCustomer(email: string, name: string): Promise<Stripe.Customer> {
    const stripe = getStripe();
    return await stripe.customers.create({
      email,
      name,
    });
  },

  async createCheckoutSession(
    customerId: string,
    priceId: string,
    userId: string
  ): Promise<Stripe.Checkout.Session> {
    const stripe = getStripe();
    return await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/dashboard?success=true`,
      cancel_url: `${process.env.FRONTEND_URL}/pricing?canceled=true`,
      metadata: {
        userId,
      },
    });
  },

  async createCustomerPortalSession(
    customerId: string
  ): Promise<Stripe.BillingPortal.Session> {
    const stripe = getStripe();
    return await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${process.env.FRONTEND_URL}/billing`,
    });
  },

  async getSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
    const stripe = getStripe();
    return await stripe.subscriptions.retrieve(subscriptionId);
  },
};

// Helper para exportar o stripe de forma lazy (usado em webhooks.ts)
export const getStripeInstance = (): Stripe => {
  return getStripe();
};