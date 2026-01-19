export default function About() {
  return (
    <section className="py-32 sm:py-40 lg:py-52 bg-graphite w-full">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-5xl w-full block">
          <div className="text-center mb-20 lg:mb-28">
            <h2 className="text-4xl font-bold tracking-tight text-ice-white sm:text-5xl mb-8">
              Sobre Nossos Serviços
            </h2>
            <p className="mt-8 text-xl leading-8 text-ice-white/70 max-w-3xl mx-auto">
              Oferecemos soluções completas de marketing digital sob medida para o seu negócio
            </p>
          </div>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="bg-gray-lead/30 rounded-xl p-10 lg:p-12 border border-gold/10 hover:border-gold/30 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gold mb-8">
                O Que Fazemos
              </h3>
              <p className="text-lg leading-8 text-ice-white/80">
                Somos especialistas em marketing digital que trabalham para transformar sua presença online.
                Oferecemos desde gestão de redes sociais até estratégias avançadas de campanhas publicitárias,
                tudo adaptado às necessidades específicas do seu negócio.
              </p>
            </div>
            <div className="bg-gray-lead/30 rounded-xl p-10 lg:p-12 border border-gold/10 hover:border-gold/30 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gold mb-8">
                Como Funciona
              </h3>
              <p className="text-lg leading-8 text-ice-white/80">
                Ao assinar um de nossos planos, você terá acesso a uma equipe dedicada de profissionais
                que irão cuidar de toda a estratégia digital da sua empresa. Não precisa se preocupar
                com a complexidade do marketing digital - nós fazemos isso por você.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
