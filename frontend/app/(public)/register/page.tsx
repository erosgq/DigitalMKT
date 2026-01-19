import Link from 'next/link';
import RegisterForm from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-black py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex justify-center">
          <span className="text-2xl font-bold text-gold">DigitalMKT</span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-bold leading-9 tracking-tight text-ice-white">
          Crie sua conta
        </h2>
        <p className="mt-2 text-center text-sm text-ice-white/60">
          Ou{' '}
          <Link href="/login" className="font-semibold text-gold hover:text-gold-light transition-colors">
            entre com uma conta existente
          </Link>
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="bg-graphite border border-gold/20 rounded-lg px-6 py-12 shadow-card sm:px-12">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
