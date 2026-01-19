'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { authApi } from '@/lib/api';

const registerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  confirmPassword: z.string().min(6, 'Confirmação de senha é obrigatória'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setLoading(true);
      setError('');
      const response = await authApi.register({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      if (typeof window !== 'undefined') {
        localStorage.setItem('token', response.token);
      }

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error?.message || 'Erro ao criar conta');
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
        <label htmlFor="name" className="block text-sm font-medium leading-6 text-ice-white">
          Nome
        </label>
        <div className="mt-2">
          <input
            {...register('name')}
            type="text"
            autoComplete="name"
            className="block w-full rounded-md border-0 py-1.5 bg-graphite text-ice-white border border-gold/20 placeholder:text-ice-white/40 focus:ring-2 focus:ring-gold focus:border-gold shadow-sm transition-all duration-300 sm:text-sm sm:leading-6"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
          )}
        </div>
      </div>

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
        <label htmlFor="password" className="block text-sm font-medium leading-6 text-ice-white">
          Senha
        </label>
        <div className="mt-2">
          <input
            {...register('password')}
            type="password"
            autoComplete="new-password"
            className="block w-full rounded-md border-0 py-1.5 bg-graphite text-ice-white border border-gold/20 placeholder:text-ice-white/40 focus:ring-2 focus:ring-gold focus:border-gold shadow-sm transition-all duration-300 sm:text-sm sm:leading-6"
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium leading-6 text-ice-white">
          Confirmar Senha
        </label>
        <div className="mt-2">
          <input
            {...register('confirmPassword')}
            type="password"
            autoComplete="new-password"
            className="block w-full rounded-md border-0 py-1.5 bg-graphite text-ice-white border border-gold/20 placeholder:text-ice-white/40 focus:ring-2 focus:ring-gold focus:border-gold shadow-sm transition-all duration-300 sm:text-sm sm:leading-6"
          />
          {errors.confirmPassword && (
            <p className="mt-1 text-sm text-red-400">{errors.confirmPassword.message}</p>
          )}
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={loading}
          className="flex w-full justify-center rounded-md bg-black border border-gold px-3 py-1.5 text-sm font-semibold leading-6 text-ice-white shadow-sm hover:shadow-gold-glow-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Criando conta...' : 'Criar Conta'}
        </button>
      </div>

      <p className="text-center text-sm text-ice-white/60">
        Já tem uma conta?{' '}
        <Link href="/login" className="font-semibold text-gold hover:text-gold-light transition-colors">
          Entrar
        </Link>
      </p>
    </form>
  );
}
