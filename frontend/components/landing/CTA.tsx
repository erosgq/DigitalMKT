import Link from 'next/link';

export default function CTA() {
  return (
    <section className="bg-gradient-black-graphite relative overflow-hidden py-32 sm:py-40 lg:py-52 w-full">
      <div className="absolute inset-0 bg-gold/5"></div>
      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 block">
        <div className="mx-auto max-w-3xl w-full text-center block">
          <h2 className="text-4xl font-bold tracking-tight text-ice-white sm:text-5xl lg:text-6xl mb-8">
            Pronto para Crescer?
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-xl leading-8 text-ice-white/70">
            Comece agora e tenha todo o marketing digital do seu negócio nas mãos de especialistas.
          </p>
          <div className="mt-16 lg:mt-20 flex flex-col sm:flex-row items-center justify-center gap-8">
            <Link
              href="/register"
              className="w-full sm:w-auto rounded-lg bg-black border-2 border-gold px-8 py-4 text-lg font-semibold text-ice-white shadow-sm hover:shadow-gold-glow hover:bg-gold/5 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Criar Conta Gratuita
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
