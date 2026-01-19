# Guia de Configuração do Banco de Dados

## Opção 1: Docker (Recomendado - Mais Rápido)

### Pré-requisito
Você precisa ter Docker Desktop instalado: https://www.docker.com/products/docker-desktop/

### Passos

1. **Inicie o Docker Desktop** (se ainda não estiver rodando)

2. **Execute o comando para criar o container PostgreSQL:**

```powershell
docker run --name postgres-digitalmkt `
  -e POSTGRES_PASSWORD=senha123 `
  -e POSTGRES_DB=digitalmkt `
  -p 5432:5432 `
  -d postgres:latest
```

**Explicação dos parâmetros:**
- `--name postgres-digitalmkt`: Nome do container
- `-e POSTGRES_PASSWORD=senha123`: Senha do usuário postgres (altere se quiser)
- `-e POSTGRES_DB=digitalmkt`: Nome do banco de dados
- `-p 5432:5432`: Porta (5432 no host, 5432 no container)
- `-d`: Rodar em background
- `postgres:latest`: Imagem do PostgreSQL

3. **Configure o `.env` do backend:**

```env
DATABASE_URL=postgresql://postgres:senha123@localhost:5432/digitalmkt
```

4. **Verificar se está rodando:**

```powershell
docker ps
```

Deve aparecer o container `postgres-digitalmkt` na lista.

5. **Comandos úteis do Docker:**

```powershell
# Parar o container
docker stop postgres-digitalmkt

# Iniciar o container (se já existe)
docker start postgres-digitalmkt

# Ver logs
docker logs postgres-digitalmkt

# Remover o container (se precisar recriar)
docker rm -f postgres-digitalmkt
```

---

## Opção 2: Supabase (Sem Instalar Nada)

### Passos

1. **Crie uma conta gratuita:**
   - Acesse: https://supabase.com
   - Clique em "Start your project"
   - Faça login com GitHub ou email

2. **Crie um novo projeto:**
   - Clique em "New Project"
   - Escolha uma organização (ou crie uma)
   - Nome do projeto: `digitalmkt` (ou qualquer nome)
   - Senha do banco: **ANOTE BEM ESTA SENHA**
   - Região: escolha a mais próxima (ex: South America)
   - Clique em "Create new project"

3. **Aguarde o projeto ser criado** (pode levar 1-2 minutos)

4. **Obtenha a Connection String:**
   - No dashboard do Supabase, vá em **Settings** → **Database**
   - Role até encontrar **Connection string**
   - Selecione **Connection pooling** (modo Session)
   - Copie a string que começa com `postgresql://postgres.xxxxx:...`

5. **Configure o `.env` do backend:**

Cole a connection string completa no `.env`:

```env
DATABASE_URL=postgresql://postgres.xxxxx:[SUA-SENHA]@aws-0-sa-east-1.pooler.supabase.com:6543/postgres
```

**Importante:** Substitua `[SUA-SENHA]` pela senha que você definiu ao criar o projeto.

---

## Após Configurar o Banco (Docker ou Supabase)

### 1. Execute as migrations do Prisma:

```powershell
cd backend
npm run prisma:migrate
```

Isso vai:
- Criar todas as tabelas no banco
- Aplicar o schema do Prisma

### 2. (Opcional) Popule com dados iniciais:

```powershell
npm run prisma:seed
```

**Nota:** Antes de rodar o seed, atualize os `stripe_price_id` no arquivo `prisma/seed.ts` com os IDs reais do Stripe.

### 3. Inicie o backend:

```powershell
npm run dev
```

Deve aparecer:
```
Server running on port 5000
```

---

## Verificar se está funcionando

### Com Docker:

```powershell
# Ver se o container está rodando
docker ps

# Ver logs do PostgreSQL
docker logs postgres-digitalmkt
```

### Testar conexão:

No backend, quando iniciar, deve aparecer:
```
Connected to PostgreSQL database
```

---

## Troubleshooting

### Erro: "port 5432 is already allocated"

Algo já está usando a porta 5432. Opções:

1. **Usar outra porta no Docker:**
```powershell
docker run --name postgres-digitalmkt `
  -e POSTGRES_PASSWORD=senha123 `
  -e POSTGRES_DB=digitalmkt `
  -p 5433:5432 `
  -d postgres:latest
```

E no `.env`:
```env
DATABASE_URL=postgresql://postgres:senha123@localhost:5433/digitalmkt
```

2. **Parar o serviço que está usando a porta 5432**

### Erro: "database does not exist"

Execute as migrations:
```powershell
cd backend
npm run prisma:migrate
```

### Erro de conexão com Supabase

- Verifique se a senha está correta na connection string
- Certifique-se de usar o modo "Connection pooling" (porta 6543)
- Verifique se o projeto está ativo no dashboard do Supabase

---

## Recomendação

Para desenvolvimento local, use **Docker** (Opção 1) - é mais rápido e fácil de gerenciar.

Para produção ou se não quiser instalar nada, use **Supabase** (Opção 2).
