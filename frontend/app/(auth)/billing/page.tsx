'use client';

import { useEffect, useState } from 'react';
import { subscriptionApi } from '@/lib/api';
import type { Subscription, SubscriptionPlan } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function BillingPage() {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [openingPortal, setOpeningPortal] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const [subData, plansData] = await Promise.all([
          subscriptionApi.getSubscription(),
          subscriptionApi.getPlans(),
        ]);
        setSubscription(subData);
        setPlans(plansData);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleOpenPortal = async () => {
    try {
      setOpeningPortal(true);
      const response = await subscriptionApi.createPortal();
      if (response.url) {
        window.location.href = response.url;
      }
    } catch (error) {
      console.error('Erro ao abrir portal:', error);
      alert('Erro ao abrir portal de gerenciamento');
      setOpeningPortal(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-ice-white/60">Carregando...</p>
      </div>
    );
  }

  const currentPlan = subscription
    ? plans.find((p) => p.id === subscription.plan_id)
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-ice-white">Gerenciamento de Assinatura</h1>
        <p className="mt-2 text-sm text-ice-white/60">
          Gerencie sua assinatura, método de pagamento e histórico de faturas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Plano Atual */}
        <div className="overflow-hidden rounded-lg bg-graphite border border-gold/20 shadow-card">
          <div className="p-6">
            <h2 className="text-lg font-medium text-ice-white">Plano Atual</h2>
            {subscription && currentPlan ? (
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-ice-white">{currentPlan.name}</p>
                    <p className="text-sm text-ice-white/60">
                      {formatCurrency(currentPlan.price)}/mês
                    </p>
                  </div>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold border ${
                      subscription.status === 'active'
                        ? 'bg-green-900/30 text-green-400 border-green-500/30'
                        : subscription.status === 'trialing'
                        ? 'bg-blue-900/30 text-blue-400 border-blue-500/30'
                        : subscription.status === 'past_due'
                        ? 'bg-yellow-900/30 text-yellow-400 border-yellow-500/30'
                        : 'bg-gray-lead text-ice-white/60 border-gold/20'
                    }`}
                  >
                    {subscription.status === 'active'
                      ? 'Ativa'
                      : subscription.status === 'trialing'
                      ? 'Período de Teste'
                      : subscription.status === 'past_due'
                      ? 'Pagamento Pendente'
                      : 'Cancelada'}
                  </span>
                </div>
                {subscription.current_period_end && (
                  <div className="mt-4 border-t border-gold/20 pt-4">
                    <p className="text-sm text-ice-white/60">
                      Próxima renovação:{' '}
                      <span className="font-medium text-ice-white">
                        {new Date(subscription.current_period_end).toLocaleDateString('pt-BR')}
                      </span>
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-4">
                <p className="text-sm text-ice-white/60">
                  Você não possui uma assinatura ativa no momento.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Histórico de Pagamentos */}
        <div className="overflow-hidden rounded-lg bg-graphite border border-gold/20 shadow-card">
          <div className="p-6">
            <h2 className="text-lg font-medium text-ice-white">Histórico de Pagamentos</h2>
            <div className="mt-4">
              <p className="text-sm text-ice-white/70">
                Acesse o portal do Stripe para ver seu histórico completo de pagamentos e faturas.
              </p>
              {subscription && subscription.status !== null && (
                <button
                  onClick={handleOpenPortal}
                  disabled={openingPortal}
                  className="mt-4 inline-flex items-center rounded-md bg-black border border-gold px-4 py-2 text-sm font-semibold text-ice-white shadow-sm hover:shadow-gold-glow-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {openingPortal ? 'Abrindo...' : 'Gerenciar Assinatura'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Informações Importantes */}
      <div className="mt-6 overflow-hidden rounded-lg bg-graphite border border-gold/20 shadow-card">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gold">Informações Importantes</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ice-white/70">
            <li>
              Você pode atualizar seu método de pagamento a qualquer momento através do portal do
              Stripe.
            </li>
            <li>
              Ao cancelar sua assinatura, você continuará tendo acesso até o final do período
              pago.
            </li>
            <li>
              Todas as alterações na sua assinatura serão processadas através do portal seguro do
              Stripe.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
