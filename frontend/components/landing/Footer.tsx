import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/10 w-full" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl w-full px-4 pb-12 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pt-36">
        <div className="xl:grid xl:grid-cols-3 xl:gap-12">
          <div className="grid grid-cols-2 gap-10 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-10">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-ice-white mb-6">
                  Serviços
                </h3>
                <ul role="list" className="space-y-5">
                  <li>
                    <Link
                      href="#planos"
                      className="text-sm leading-6 text-ice-white/60 hover:text-gold transition-colors"
                    >
                      Planos
                    </Link>
                  </li>
                  <li>
                    <a
                      href="#sobre"
                      className="text-sm leading-6 text-ice-white/60 hover:text-gold transition-colors"
                    >
                      Sobre
                    </a>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-ice-white mb-6">
                  Suporte
                </h3>
                <ul role="list" className="space-y-5">
                  <li>
                    <a
                      href="#faq"
                      className="text-sm leading-6 text-ice-white/60 hover:text-gold transition-colors"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm leading-6 text-ice-white/60 hover:text-gold transition-colors"
                    >
                      Contato
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-10 xl:mt-0">
            <h3 className="text-sm font-semibold leading-6 text-ice-white mb-4">
              Assine nossa newsletter
            </h3>
            <p className="text-sm leading-6 text-ice-white/60">
              Receba dicas e novidades sobre marketing digital.
            </p>
          </div>
        </div>
        <div className="mt-20 border-t border-gold/20 pt-12 sm:mt-24 lg:mt-28">
          <p className="text-xs leading-5 text-ice-white/40">
            &copy; {new Date().getFullYear()} DigitalMKT. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
