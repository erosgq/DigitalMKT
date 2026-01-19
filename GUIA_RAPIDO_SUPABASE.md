# Guia Rápido - Configurar PostgreSQL com Supabase

## Passo a Passo (5 minutos)

### 1. Criar Conta no Supabase

1. Acesse: **https://supabase.com**
2. Clique em **"Start your project"**
3. Faça login com GitHub ou crie conta com email

### 2. Criar Projeto

1. Clique em **"New Project"**
2. Se pedir, crie uma organização (pode usar seu nome)
3. Preencha:
   - **Name**: `digitalmkt` (ou qualquer nome)
   - **Database Password**: **ANOTE ESTA SENHA** (ex: `MinhaSenha123!`)
   - **Region**: Escolha `South America (São Paulo)` ou a mais próxima
4. Clique em **"Create new project"**
5. Aguarde 1-2 minutos enquanto o projeto é criado

### 3. Obter Connection String

1. No dashboard do Supabase, vá em **Settings** (ícone de engrenagem no canto inferior esquerdo)
2. Clique em **Database**
3. Role até encontrar **Connection string**
4. Selecione a aba **"Connection pooling"**
5. Selecione **"Session mode"**
6. Copie a string que aparece (algo como):

```
postgresql://postgres.xxxxx:[YOUR-PASSWORD]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres
```

### 4. Configurar Backend

1. Abra o arquivo `backend/.env`
2. Cole a connection string no `DATABASE_URL`, substituindo `[YOUR-PASSWORD]` pela senha que você criou:

```env
DATABASE_URL=postgresql://postgres.xxxxx:MinhaSenha123!@aws-0-sa-east-1.pooler.supabase.com:6543/postgres
```

**Exemplo completo do `.env`:**

```env
PORT=5000
DATABASE_URL=postgresql://postgres.xxxxx:MinhaSenha123!@aws-0-sa-east-1.pooler.supabase.com:6543/postgres
JWT_SECRET=minha-chave-secreta-super-segura-123456
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### 5. Executar Migrations

No terminal, dentro da pasta `backend`:

```powershell
cd backend
npm run prisma:migrate
```

Quando perguntar o nome da migration, digite: `init` e pressione Enter.

### 6. (Opcional) Popular com Dados Iniciais

```powershell
npm run prisma:seed
```

**Nota:** Antes de rodar, atualize os `stripe_price_id` no arquivo `backend/prisma/seed.ts` com os IDs reais do Stripe.

### 7. Iniciar Backend

```powershell
npm run dev
```

Deve aparecer:
```
Server running on port 5000
Connected to PostgreSQL database
```

---

## Pronto! 🎉

Agora seu backend está conectado ao banco de dados e deve funcionar corretamente.

---

## Dicas

- **Senha esquecida?** No Supabase, vá em Settings → Database → Reset database password
- **Ver dados no banco:** Use `npm run prisma:studio` no backend para abrir interface visual
- **Projeto gratuito:** Supabase oferece 500MB de banco grátis, suficiente para desenvolvimento
