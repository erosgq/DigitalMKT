import prisma from '../lib/prisma';
import type { Subscription, SubscriptionStatus } from '@prisma/client';

export type { Subscription, SubscriptionStatus };

// Tipo customizado para planos (com price como number)
export type SubscriptionPlan = {
  id: string;
  name: string;
  price: number;
  stripe_price_id: string;
  features: string[];
  created_at: Date;
  updated_at: Date;
};

export const SubscriptionModel = {
  async findByUserId(userId: string): Promise<Subscription | null> {
    return await prisma.subscription.findFirst({
      where: { user_id: userId },
      orderBy: { created_at: 'desc' },
    });
  },

  async findByStripeSubscriptionId(stripeSubscriptionId: string): Promise<Subscription | null> {
    return await prisma.subscription.findUnique({
      where: { stripe_subscription_id: stripeSubscriptionId },
    });
  },

  async create(data: {
    user_id: string;
    stripe_customer_id: string;
    stripe_subscription_id?: string | null;
    status?: SubscriptionStatus | null;
    plan_id: string;
    current_period_end?: Date | null;
  }): Promise<Subscription> {
    return await prisma.subscription.create({
      data: {
        user_id: data.user_id,
        stripe_customer_id: data.stripe_customer_id,
        stripe_subscription_id: data.stripe_subscription_id || null,
        status: data.status || null,
        plan_id: data.plan_id,
        current_period_end: data.current_period_end || null,
      },
    });
  },

  async update(data: {
    id: string;
    stripe_subscription_id?: string | null;
    status?: SubscriptionStatus | null;
    current_period_end?: Date | null;
  }): Promise<Subscription> {
    return await prisma.subscription.update({
      where: { id: data.id },
      data: {
        stripe_subscription_id: data.stripe_subscription_id,
        status: data.status,
        current_period_end: data.current_period_end,
      },
    });
  },

  async getAllPlans(): Promise<SubscriptionPlan[]> {
    const plans = await prisma.subscriptionPlan.findMany({
      orderBy: { price: 'asc' },
    });
    return plans.map(plan => ({
      id: plan.id,
      name: plan.name,
      price: Number(plan.price),
      stripe_price_id: plan.stripe_price_id,
      features: plan.features as string[],
      created_at: plan.created_at,
      updated_at: plan.updated_at,
    }));
  },

  async findPlanById(planId: string): Promise<SubscriptionPlan | null> {
    const plan = await prisma.subscriptionPlan.findUnique({
      where: { id: planId },
    });
    if (!plan) return null;
    return {
      id: plan.id,
      name: plan.name,
      price: Number(plan.price),
      stripe_price_id: plan.stripe_price_id,
      features: plan.features as string[],
      created_at: plan.created_at,
      updated_at: plan.updated_at,
    };
  },
};
