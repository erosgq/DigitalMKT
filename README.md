# DigitalMKT - SaaS de Marketing Digital

Aplicação completa de SaaS para serviços de marketing digital por assinatura, incluindo landing page, autenticação, pagamentos via Stripe e dashboard do cliente.

## Estrutura do Projeto

- **Frontend**: Next.js 14 (App Router) com TypeScript e Tailwind CSS
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL (preparado para migração para Supabase)
- **Pagamentos**: Stripe

## Pré-requisitos

- Node.js 18+ e npm
- PostgreSQL 12+
- Conta no Stripe (para pagamentos)

## Configuração

### Backend

1. Navegue até a pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente criando um arquivo `.env`:
```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/digitalmkt
JWT_SECRET=your-secret-key-change-in-production
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

4. Configure o Prisma e execute as migrations:
```bash
# Gerar o Prisma Client
npm run prisma:generate

# Criar e aplicar a primeira migration
npm run prisma:migrate

# (Opcional) Popular o banco com dados iniciais (planos)
npm run prisma:seed
```

**Importante**: Antes de rodar o seed, você precisa:
- Criar os produtos e preços no Stripe Dashboard
- Atualizar os `stripe_price_id` no arquivo `backend/prisma/seed.ts` com os IDs reais do Stripe

**Comandos úteis do Prisma:**
- `npm run prisma:studio` - Abre uma interface visual para visualizar e editar dados
- `npm run prisma:migrate:deploy` - Aplica migrations em produção (sem prompts)

5. Inicie o servidor em modo desenvolvimento:
```bash
npm run dev
```

O backend estará rodando em `http://localhost:5000`

### Frontend

1. Navegue até a pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente criando um arquivo `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O frontend estará rodando em `http://localhost:3000`

## Configuração do Stripe

1. Crie uma conta no Stripe (se ainda não tiver)
2. Acesse o Dashboard do Stripe
3. Vá em Products e crie dois produtos:
   - **Básico**: Preço mensal de R$ 97,00
   - **Premium**: Preço mensal de R$ 197,00
4. Copie os Price IDs gerados
5. Atualize o arquivo `backend/prisma/seed.ts` com os Price IDs reais
6. Para webhooks em desenvolvimento, use o Stripe CLI:
```bash
stripe listen --forward-to localhost:5000/api/webhooks/stripe
```
7. Copie o webhook secret gerado e adicione ao `.env` do backend

## Funcionalidades Implementadas

- ✅ Landing page completa com todas as seções
- ✅ Sistema de autenticação (registro e login) com JWT
- ✅ Integração com Stripe para assinaturas
- ✅ Dashboard do cliente
- ✅ Página de billing com gerenciamento via Stripe Portal
- ✅ Webhooks do Stripe para sincronização de assinaturas
- ✅ Proteção de rotas no frontend
- ✅ Design responsivo e moderno

## Estrutura de Pastas

### Frontend
```
frontend/
├── app/
│   ├── (public)/      # Rotas públicas (landing, login, register)
│   └── (auth)/        # Rotas protegidas (dashboard, billing)
├── components/
│   ├── landing/       # Componentes da landing page
│   ├── auth/          # Componentes de autenticação
│   └── dashboard/     # Componentes do dashboard
├── lib/               # Utilitários e API client
└── types/             # Tipos TypeScript
```

### Backend
```
backend/
├── src/
│   ├── routes/        # Rotas da API
│   ├── controllers/   # Controllers (se necessário)
│   ├── middleware/    # Middlewares (auth, error handler)
│   ├── services/      # Services (auth, stripe)
│   ├── models/        # Models do banco de dados
│   ├── db/            # Conexão e migrations
│   └── utils/         # Utilitários
```

## Migração para Supabase

O projeto está preparado para migração para Supabase:

1. O schema do banco está estruturado de forma compatível
2. As variáveis de ambiente usam `DATABASE_URL` padrão
3. Para migrar:
   - Crie um projeto no Supabase
   - Use o SQL das migrations para criar as tabelas
   - Atualize `DATABASE_URL` com a string de conexão do Supabase
   - Considere usar Supabase Auth em vez de JWT customizado (opcional)

## Próximos Passos

- [ ] Implementar testes unitários e de integração
- [ ] Adicionar mais funcionalidades no dashboard (métricas, relatórios)
- [ ] Implementar sistema de notificações
- [ ] Adicionar mais opções de planos
- [ ] Melhorar SEO da landing page
- [ ] Adicionar analytics

## Licença

ISC
