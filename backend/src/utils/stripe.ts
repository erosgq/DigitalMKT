import type { SubscriptionStatus } from '@prisma/client';

export function mapStripeStatusToDbStatus(stripeStatus: string): SubscriptionStatus | null {
  const statusMap: Record<string, SubscriptionStatus> = {
    active: 'active',
    canceled: 'canceled',
    past_due: 'past_due',
    trialing: 'trialing',
    incomplete: 'canceled',
    incomplete_expired: 'canceled',
    unpaid: 'past_due',
  };

  return statusMap[stripeStatus] || null;
}
