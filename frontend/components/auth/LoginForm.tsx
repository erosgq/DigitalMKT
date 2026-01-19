'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authApi } from '@/lib/api';

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);
      setError('');
      const response = await authApi.login(data);
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', response.token);
      }

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="rounded-md bg-red-900/20 border border-red-500/30 p-4">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium leading-6 text-ice-white">
          Email
        </label>
        <div className="mt-2">
          <input
            {...register('email')}
            type="email"
            autoComplete="email"
            className="block w-full rounded-md border-0 py-1.5 bg-graphite text-ice-white border border-gold/20 placeholder:text-ice-white/40 focus:ring-2 focus:ring-gold focus:border-gold shadow-sm transition-all duration-300 sm:text-sm sm:leading-6"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="block text-sm font-medium leading-6 text-ice-white">
            Senha
          </label>
        </div>
        <div className="mt-2">
          <input
            {...register('password')}
            type="password"
            autoComplete="current-password"
            className="block w-full rounded-md border-0 py-1.5 bg-graphite text-ice-white border border-gold/20 placeholder:text-ice-white/40 focus:ring-2 focus:ring-gold focus:border-gold shadow-sm transition-all duration-300 sm:text-sm sm:leading-6"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
          )}
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={loading}
          className="flex w-full justify-center rounded-md bg-black border border-gold px-3 py-1.5 text-sm font-semibold leading-6 text-ice-white shadow-sm hover:shadow-gold-glow-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </div>

      <p className="text-center text-sm text-ice-white/60">
        Não tem uma conta?{' '}
        <Link href="/register" className="font-semibold text-gold hover:text-gold-light transition-colors">
          Criar conta
        </Link>
      </p>
    </form>
  );
}
