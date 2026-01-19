'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { subscriptionApi } from '@/lib/api';
import type { SubscriptionPlan } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function Pricing() {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlans() {
      try {
        const data = await subscriptionApi.getPlans();
        setPlans(data);
      } catch (error) {
        console.error('Erro ao buscar planos:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPlans();
  }, []);

  if (loading) {
    return (
      <section id="planos" className="bg-black py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-ice-white/60">Carregando planos...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="planos" className="bg-black py-32 sm:py-40 lg:py-52 w-full">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-4xl w-full text-center mb-20 lg:mb-28 block">
          <h2 className="text-4xl font-bold tracking-tight text-ice-white sm:text-5xl mb-8">
            Planos de Assinatura
          </h2>
          <p className="mt-8 text-xl leading-8 text-ice-white/70 max-w-2xl mx-auto">
            Escolha o plano ideal para o seu negócio. Todos incluem suporte especializado.
          </p>
        </div>
        
        {plans.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-ice-white/60 text-lg">Nenhum plano disponível no momento.</p>
          </div>
        ) : (
          <div className="mx-auto max-w-5xl w-full block">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-14">
            {plans.map((plan, index) => (
              <div
                key={plan.id}
                className="relative flex flex-col rounded-2xl bg-gradient-to-b from-graphite to-gray-lead p-10 lg:p-12 shadow-card border border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-gold-glow-sm"
              >
                {/* Badge para destaque no segundo plano */}
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gold text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                      Mais Popular
                    </span>
                  </div>
                )}
                
                <div className="flex-1">
                  <div className="mb-10">
                    <h3 className="text-2xl font-bold tracking-tight text-ice-white mb-4">
                      {plan.name}
                    </h3>
                    <div className="mt-8 flex items-baseline gap-x-2">
                      <span className="text-6xl font-bold tracking-tight text-gold">
                        {formatCurrency(plan.price)}
                      </span>
                      <span className="text-lg font-medium text-ice-white/60">/mês</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-gold/20 pt-10">
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-gold mb-8">
                      O que está incluído:
                    </h4>
                    <ul role="list" className="space-y-5">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-x-4">
                          <svg
                            className="h-6 w-6 flex-none text-gold mt-0.5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-base leading-6 text-ice-white/90">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="mt-12">
                  <Link
                    href="/register"
                    className="block w-full rounded-lg bg-black border-2 border-gold px-6 py-4 text-center text-base font-semibold leading-6 text-ice-white shadow-sm hover:shadow-gold-glow-sm hover:bg-gold/5 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    Assinar Agora
                  </Link>
                </div>
              </div>
            ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
