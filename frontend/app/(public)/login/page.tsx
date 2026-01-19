import Link from 'next/link';
import LoginForm from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-black py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link href="/" className="flex justify-center">
          <span className="text-2xl font-bold text-gold">DigitalMKT</span>
        </Link>
        <h2 className="mt-6 text-center text-3xl font-bold leading-9 tracking-tight text-ice-white">
          Entre na sua conta
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="bg-graphite border border-gold/20 rounded-lg px-6 py-12 shadow-card sm:px-12">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
