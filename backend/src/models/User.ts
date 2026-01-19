import prisma from '../lib/prisma';
import type { User } from '@prisma/client';

export type CreateUserData = {
  email: string;
  password_hash: string;
  name: string;
  stripe_customer_id?: string | null;
};

// Tipo para usuário sem password_hash (para retornos seguros)
export type SafeUser = Omit<User, 'password_hash'>;

// Tipo para usuário com password_hash (para autenticação)
export type UserWithPassword = User;

export const UserModel = {
  async findByEmail(email: string): Promise<UserWithPassword | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  },

  async findById(id: string): Promise<SafeUser | null> {
    return await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        stripe_customer_id: true,
        created_at: true,
        updated_at: true,
      },
    });
  },

  async create(data: CreateUserData): Promise<SafeUser> {
    const user = await prisma.user.create({
      data: {
        email: data.email,
        password_hash: data.password_hash,
        name: data.name,
        stripe_customer_id: data.stripe_customer_id || null,
      },
    });
    
    // Remove password_hash do retorno
    const { password_hash, ...safeUser } = user;
    return safeUser;
  },

  async updateStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void> {
    await prisma.user.update({
      where: { id: userId },
      data: { stripe_customer_id: stripeCustomerId },
    });
  },
};
