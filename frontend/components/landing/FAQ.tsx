'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'Como funciona o serviço de marketing digital?',
    answer:
      'Após assinar um plano, nossa equipe de especialistas cuidará de todo o marketing digital do seu negócio, incluindo gestão de redes sociais, criação de conteúdo, campanhas publicitárias e análise de resultados.',
  },
  {
    question: 'Posso cancelar minha assinatura a qualquer momento?',
    answer:
      'Sim, você pode cancelar sua assinatura a qualquer momento através do painel de controle ou entrando em contato com nosso suporte. Não há taxas de cancelamento.',
  },
  {
    question: 'Quanto tempo leva para ver resultados?',
    answer:
      'Os resultados começam a aparecer geralmente em 2-4 semanas, mas isso pode variar dependendo do seu negócio e do plano escolhido. Forneceremos relatórios regulares para acompanhar o progresso.',
  },
  {
    question: 'Preciso ter experiência com marketing digital?',
    answer:
      'Não é necessário ter experiência. Nossa equipe cuida de tudo para você. Você apenas precisa fornecer informações sobre seu negócio e objetivos.',
  },
  {
    question: 'Os planos incluem criação de conteúdo?',
    answer:
      'Sim, todos os nossos planos incluem criação e publicação regular de conteúdo nas redes sociais. O volume e complexidade variam conforme o plano escolhido.',
  },
  {
    question: 'Como posso acompanhar os resultados?',
    answer:
      'Você terá acesso a um dashboard onde pode acompanhar métricas importantes como engajamento, alcance, conversões e outras métricas relevantes. Também forneceremos relatórios mensais detalhados.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-black py-32 sm:py-40 lg:py-52 w-full">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-4xl w-full mb-20 lg:mb-28 text-center block">
          <h2 className="text-4xl font-bold tracking-tight text-ice-white sm:text-5xl mb-8">
            Perguntas Frequentes
          </h2>
          <p className="text-xl leading-8 text-ice-white/70">
            Tire suas dúvidas sobre nossos serviços de marketing digital
          </p>
        </div>
        <div className="mx-auto max-w-4xl w-full block">
          <dl className="space-y-8">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-graphite/50 rounded-xl border border-gold/10 p-8 lg:p-10 hover:border-gold/30 transition-all duration-300"
              >
                <dt className="text-lg font-bold leading-7 text-ice-white">
                  <button
                    type="button"
                    className="flex w-full items-start justify-between text-left gap-6"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    aria-expanded={openIndex === index}
                  >
                    <span className="text-left">{faq.question}</span>
                    <span className="flex-shrink-0 flex h-7 items-center">
                      {openIndex === index ? (
                        <svg
                          className="h-6 w-6 text-gold"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.5 15.75l7.5-7.5 7.5 7.5"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="h-6 w-6 text-gold"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="2"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                          />
                        </svg>
                      )}
                    </span>
                  </button>
                </dt>
                {openIndex === index && (
                  <dd className="mt-6 pt-6 border-t border-gold/20">
                    <p className="text-base leading-7 text-ice-white/80">{faq.answer}</p>
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
