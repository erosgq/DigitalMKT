'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authApi } from '@/lib/api';
import type { User } from '@/types';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const token = localStorage.getItem('token');
      if (!token) {
        router.push('/login');
        return;
      }

      try {
        const userData = await authApi.me();
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      // Ignorar erros no logout
    } finally {
      localStorage.removeItem('token');
      router.push('/');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <p className="text-ice-white/60">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <nav className="bg-graphite border-b border-gold/10 shadow-lg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex">
              <Link href="/dashboard" className="flex items-center">
                <span className="text-xl font-bold text-gold">DigitalMKT</span>
              </Link>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center border-b-2 border-gold px-1 pt-1 text-sm font-medium text-ice-white"
                >
                  Dashboard
                </Link>
                <Link
                  href="/billing"
                  className="inline-flex items-center border-b-2 border-transparent px-1 pt-1 text-sm font-medium text-ice-white/60 hover:border-gold/30 hover:text-ice-white transition-colors"
                >
                  Billing
                </Link>
              </div>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:items-center">
              <span className="mr-4 text-sm text-ice-white/80">{user?.name}</span>
              <button
                onClick={handleLogout}
                className="rounded-md bg-black border border-gold/20 px-3 py-2 text-sm font-semibold text-ice-white shadow-sm hover:border-gold hover:shadow-gold-glow-sm transition-all duration-300"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
