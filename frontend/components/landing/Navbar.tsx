import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-graphite border-b border-gold/10 shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-graphite/95 w-full">
      <div className="mx-auto max-w-[1920px] w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex h-18 sm:h-20 justify-between items-center w-full">
          <div className="flex items-center flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-gold">DigitalMKT</span>
            </Link>
          </div>
          <div className="hidden md:flex md:items-center md:gap-8 lg:gap-10 flex-shrink-0">
            <Link
              href="#planos"
              className="text-base font-medium text-ice-white hover:text-gold transition-colors whitespace-nowrap"
            >
              Planos
            </Link>
            <Link
              href="/login"
              className="text-base font-medium text-ice-white hover:text-gold transition-colors whitespace-nowrap"
            >
              Entrar
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-black border-2 border-gold px-6 py-2.5 text-base font-semibold text-ice-white shadow-sm hover:shadow-gold-glow-sm hover:bg-gold/5 transition-all duration-300 whitespace-nowrap"
            >
              Criar Conta
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
