import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-black-graphite py-32 sm:py-48 lg:py-64 w-full">
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-4xl w-full text-center block">
          <h1 className="text-5xl font-bold tracking-tight text-ice-white sm:text-6xl lg:text-7xl leading-tight">
            Marketing Digital
            <span className="block text-gold mt-4 lg:mt-6">Especializado</span>
            <span className="block text-ice-white mt-4 lg:mt-6 text-4xl sm:text-5xl lg:text-6xl">para o Seu Negócio</span>
          </h1>
          <p className="mt-10 lg:mt-12 text-xl leading-8 text-ice-white/70 sm:text-2xl sm:leading-9 max-w-3xl mx-auto">
            Receba um serviço completo de marketing digital personalizado para sua demanda.
            Gestão de redes sociais, campanhas, análise de métricas e muito mais.
          </p>
          <div className="mt-16 lg:mt-20 flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link
              href="/register"
              className="w-full sm:w-auto rounded-lg bg-black border-2 border-gold px-8 py-4 text-lg font-semibold text-ice-white shadow-sm hover:shadow-gold-glow hover:bg-gold/5 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Começar Agora
            </Link>
            <Link
              href="#planos"
              className="text-lg font-semibold leading-7 text-gold hover:text-gold-light transition-colors inline-flex items-center gap-2"
            >
              Ver Planos <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
