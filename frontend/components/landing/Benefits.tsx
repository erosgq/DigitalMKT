const benefits = [
  {
    name: 'Economia de Tempo',
    description: 'Foque no que você faz de melhor enquanto cuidamos do seu marketing digital.',
    icon: '⏰',
  },
  {
    name: 'Resultados Mensuráveis',
    description: 'Acompanhe o crescimento do seu negócio com relatórios detalhados de performance.',
    icon: '📊',
  },
  {
    name: 'Especialistas Dedicados',
    description: 'Equipe especializada trabalhando exclusivamente para o sucesso do seu negócio.',
    icon: '👥',
  },
  {
    name: 'Estratégias Personalizadas',
    description: 'Soluções sob medida para o seu negócio, não pacotes genéricos.',
    icon: '🎯',
  },
];

export default function Benefits() {
  return (
    <section className="bg-black py-32 sm:py-40 lg:py-52 w-full">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-3xl w-full text-center mb-20 lg:mb-28 block">
          <h2 className="text-4xl font-bold tracking-tight text-ice-white sm:text-5xl mb-8">
            Por Que Escolher Nossos Serviços?
          </h2>
          <p className="mt-8 text-xl leading-8 text-ice-white/70">
            Oferecemos mais do que marketing digital - oferecemos parceria para o crescimento do seu negócio.
          </p>
        </div>
        <div className="mx-auto max-w-7xl w-full">
          <dl className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-14">
            {benefits.map((benefit) => (
              <div 
                key={benefit.name} 
                className="flex flex-col bg-graphite/50 rounded-xl p-10 lg:p-12 border border-gold/10 hover:border-gold/30 transition-all duration-300 hover:shadow-gold-glow-sm"
              >
                <div className="text-5xl mb-8">{benefit.icon}</div>
                <dt className="text-xl font-bold leading-7 text-ice-white mb-6">
                  {benefit.name}
                </dt>
                <dd className="flex flex-auto flex-col">
                  <p className="text-base leading-7 text-ice-white/70">
                    {benefit.description}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
