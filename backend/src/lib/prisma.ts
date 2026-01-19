import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import dotenv from 'dotenv';

// Carregar variáveis de ambiente antes de usar
dotenv.config();

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Criar pool do PostgreSQL
const connectionString = process.env.DATABASE_URL || '';

// Validar se DATABASE_URL existe e não está vazia
if (!connectionString || connectionString.trim() === '') {
  throw new Error(
    'DATABASE_URL não está configurada. Por favor, defina a variável de ambiente DATABASE_URL no arquivo .env'
  );
}

// Parse da URL para garantir que a senha seja tratada corretamente
let pool: Pool;
try {
  // Limpar a URL de caracteres extras antes do @
  const cleanConnectionString = connectionString.replace(/([^@])&+@/g, '$1@');
  const url = new URL(cleanConnectionString);
  
  // Decodificar a senha corretamente
  const password = decodeURIComponent(url.password || '');
  
  pool = new Pool({
    host: url.hostname,
    port: parseInt(url.port || '5432'),
    database: url.pathname.slice(1), // Remove a barra inicial
    user: url.username,
    password: password, // Senha decodificada como string
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });
} catch (error) {
  // Se falhar o parsing, tenta com connection string direta (se não estiver vazia)
  if (connectionString && connectionString.trim() !== '') {
    console.warn('Aviso: Falha ao parsear DATABASE_URL, usando connection string direta:', error);
    pool = new Pool({ connectionString });
  } else {
    throw new Error(
      'DATABASE_URL inválida ou vazia. Por favor, verifique a configuração no arquivo .env'
    );
  }
}

const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
