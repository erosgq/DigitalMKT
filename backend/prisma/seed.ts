import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.DATABASE_URL || '';
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');

  // Criar planos padrão
  const plans = [
    {
      name: 'Básico',
      price: 97.00,
      stripe_price_id: 'price_basic_monthly', // Substituir pelo ID real do Stripe
      features: [
        'Gestão de redes sociais',
        'Publicação de conteúdo',
        'Análise básica de métricas',
        'Suporte por email',
      ],
    },
    {
      name: 'Premium',
      price: 197.00,
      stripe_price_id: 'price_premium_monthly', // Substituir pelo ID real do Stripe
      features: [
        'Tudo do plano Básico',
        'Gestão completa de campanhas',
        'Análise avançada de métricas',
        'Suporte prioritário',
        'Estratégias personalizadas',
        'Relatórios mensais detalhados',
      ],
    },
  ];

  for (const plan of plans) {
    await prisma.subscriptionPlan.upsert({
      where: { stripe_price_id: plan.stripe_price_id },
      update: {},
      create: plan,
    });
    console.log(`✓ Plano "${plan.name}" criado/atualizado`);
  }

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
