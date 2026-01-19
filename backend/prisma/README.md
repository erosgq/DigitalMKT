# Prisma Setup

Este projeto usa Prisma ORM para gerenciar o banco de dados PostgreSQL.

## Primeira Configuração

1. **Configure a `DATABASE_URL` no arquivo `.env`:**
```env
DATABASE_URL=postgresql://usuario:senha@localhost:5432/digitalmkt
```

2. **Crie o banco de dados (se ainda não existir):**
```sql
CREATE DATABASE digitalmkt;
```

3. **Gere o Prisma Client:**
```bash
npm run prisma:generate
```

4. **Crie e aplique as migrations:**
```bash
npm run prisma:migrate
```
Isso criará todas as tabelas necessárias no banco.

5. **Popule o banco com dados iniciais (planos):**
```bash
npm run prisma:seed
```

**Nota:** Antes de rodar o seed, atualize os `stripe_price_id` no arquivo `seed.ts` com os IDs reais do Stripe.

## Comandos Disponíveis

- `npm run prisma:generate` - Gera o Prisma Client após mudanças no schema
- `npm run prisma:migrate` - Cria uma nova migration e aplica no banco
- `npm run prisma:migrate:deploy` - Aplica migrations em produção (sem prompts interativos)
- `npm run prisma:studio` - Abre Prisma Studio (interface visual para o banco)
- `npm run prisma:seed` - Popula o banco com dados iniciais

## Usando Docker para PostgreSQL

Se você não tem PostgreSQL instalado localmente, pode usar Docker:

```bash
docker run --name postgres-digitalmkt \
  -e POSTGRES_PASSWORD=senha123 \
  -e POSTGRES_DB=digitalmkt \
  -p 5432:5432 \
  -d postgres
```

Então configure no `.env`:
```env
DATABASE_URL=postgresql://postgres:senha123@localhost:5432/digitalmkt
```

## Supabase

Para usar Supabase, obtenha a connection string em Settings → Database e configure no `.env`.
