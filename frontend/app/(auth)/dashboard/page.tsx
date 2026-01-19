'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { authApi, subscriptionApi } from '@/lib/api';
import type { User, Subscription, SubscriptionPlan } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [userData, subData, plansData] = await Promise.all([
          authApi.me(),
          subscriptionApi.getSubscription(),
          subscriptionApi.getPlans(),
        ]);
        setUser(userData);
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

  const handleSubscribe = async (planId: string) => {
    try {
      const response = await subscriptionApi.createCheckout(planId);
      if (response.url) {
        window.location.href = response.url;
      }
    } catch (error) {
      console.error('Erro ao criar checkout:', error);
      alert('Erro ao iniciar processo de assinatura');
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
        <h1 className="text-3xl font-bold text-ice-white">Dashboard</h1>
        <p className="mt-2 text-sm text-ice-white/60">
          Bem-vindo, {user?.name}! Aqui está um resumo da sua conta.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Informações da Conta */}
        <div className="overflow-hidden rounded-lg bg-graphite border border-gold/20 shadow-card">
          <div className="p-6">
            <h2 className="text-lg font-medium text-ice-white">Informações da Conta</h2>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-sm font-medium text-ice-white/60">Nome</dt>
                <dd className="mt-1 text-sm text-ice-white">{user?.name}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-ice-white/60">Email</dt>
                <dd className="mt-1 text-sm text-ice-white">{user?.email}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-ice-white/60">Membro desde</dt>
                <dd className="mt-1 text-sm text-ice-white">
                  {user?.created_at
                    ? new Date(user.created_at).toLocaleDateString('pt-BR')
                    : '-'}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Status da Assinatura */}
        <div className="overflow-hidden rounded-lg bg-graphite border border-gold/20 shadow-card">
          <div className="p-6">
            <h2 className="text-lg font-medium text-ice-white">Status da Assinatura</h2>
            {subscription && currentPlan ? (
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-sm font-medium text-ice-white/60">Plano Atual</dt>
                  <dd className="mt-1 text-sm font-semibold text-gold">
                    {currentPlan.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-ice-white/60">Status</dt>
                  <dd className="mt-1">
                    <span
                      className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                        subscription.status === 'active'
                          ? 'bg-green-900/30 text-green-400 border border-green-500/30'
                          : subscription.status === 'trialing'
                          ? 'bg-blue-900/30 text-blue-400 border border-blue-500/30'
                          : subscription.status === 'past_due'
                          ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-500/30'
                          : 'bg-gray-lead text-ice-white/60 border border-gold/20'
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
                  </dd>
                </div>
                {subscription.current_period_end && (
                  <div>
                    <dt className="text-sm font-medium text-ice-white/60">Próxima Renovação</dt>
                    <dd className="mt-1 text-sm text-ice-white">
                      {new Date(subscription.current_period_end).toLocaleDateString('pt-BR')}
                    </dd>
                  </div>
                )}
                <div className="pt-4 border-t border-gold/20">
                  <Link
                    href="/billing"
                    className="text-sm font-medium text-gold hover:text-gold-light transition-colors"
                  >
                    Gerenciar Assinatura →
                  </Link>
                </div>
              </dl>
            ) : (
              <div className="mt-4">
                <p className="text-sm text-ice-white/60">
                  Você ainda não possui uma assinatura ativa.
                </p>
                <div className="mt-4">
                  <Link
                    href="/"
                    className="inline-flex items-center rounded-md bg-black border border-gold px-3 py-2 text-sm font-semibold text-ice-white shadow-sm hover:shadow-gold-glow-sm transition-all duration-300"
                  >
                    Ver Planos
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Área de Serviços (preparada para futuras features) */}
      <div className="mt-6 overflow-hidden rounded-lg bg-graphite border border-gold/20 shadow-card">
        <div className="p-6">
          <h2 className="text-lg font-medium text-ice-white">Seus Serviços</h2>
          {subscription && subscription.status === 'active' ? (
            <div className="mt-4">
              <p className="text-sm text-ice-white/70">
                Você tem acesso completo aos serviços de marketing digital. Em breve, você poderá
                acessar seus relatórios, campanhas e métricas aqui.
              </p>
            </div>
          ) : (
            <div className="mt-4">
              <p className="text-sm text-ice-white/70">
                Assine um plano para ter acesso aos serviços de marketing digital.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
