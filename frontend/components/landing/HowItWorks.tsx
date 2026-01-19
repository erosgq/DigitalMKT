const steps = [
  {
    name: 'Escolha seu Plano',
    description: 'Selecione o plano que melhor se adequa às necessidades do seu negócio.',
    number: '1',
  },
  {
    name: 'Crie sua Conta',
    description: 'Faça seu cadastro e forneça informações sobre o seu negócio.',
    number: '2',
  },
  {
    name: 'Onboarding',
    description: 'Nossa equipe entrará em contato para entender suas necessidades específicas.',
    number: '3',
  },
  {
    name: 'Comece a Crescer',
    description: 'Receba seus serviços de marketing digital e acompanhe os resultados.',
    number: '4',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-32 sm:py-40 lg:py-52 bg-graphite w-full">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-3xl w-full text-center mb-20 lg:mb-28 block">
          <h2 className="text-4xl font-bold tracking-tight text-ice-white sm:text-5xl mb-8">
            Como Funciona
          </h2>
          <p className="mt-8 text-xl leading-8 text-ice-white/70">
            Em apenas 4 passos simples, você terá todo o marketing digital do seu negócio nas mãos de especialistas.
          </p>
        </div>
        <div className="mx-auto max-w-5xl w-full block">
          <dl className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:gap-20">
            {steps.map((step) => (
              <div 
                key={step.name} 
                className="relative bg-gray-lead/30 rounded-xl p-10 lg:p-12 border border-gold/10 hover:border-gold/30 transition-all duration-300"
              >
                <div className="flex items-start gap-8">
                  <div className="flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-xl bg-gold border-2 border-gold-soft shadow-gold-glow-sm">
                    <span className="text-black font-bold text-2xl">{step.number}</span>
                  </div>
                  <div className="flex-1">
                    <dt className="text-xl font-bold leading-7 text-ice-white mb-4">
                      {step.name}
                    </dt>
                    <dd className="text-lg leading-7 text-ice-white/80">
                      {step.description}
                    </dd>
                  </div>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
