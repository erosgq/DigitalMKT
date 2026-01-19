# Instalar PostgreSQL no Windows

## Opção 1: Instalador Oficial (Recomendado)

### Passo 1: Download

1. Acesse: https://www.postgresql.org/download/windows/
2. Clique em **"Download the installer"**
3. Ou acesse diretamente: https://www.enterprisedb.com/downloads/postgres-postgresql-downloads
4. Baixe a versão mais recente (recomendado: PostgreSQL 16 ou 17)
5. Execute o instalador `.exe` baixado

### Passo 2: Instalação

1. **Welcome Screen**: Clique em **"Next"**

2. **Installation Directory**: 
   - Mantenha o padrão: `C:\Program Files\PostgreSQL\17` (ou versão que baixou)
   - Clique em **"Next"**

3. **Select Components**:
   - ✅ PostgreSQL Server (obrigatório)
   - ✅ pgAdmin 4 (interface gráfica - recomendado)
   - ✅ Stack Builder (opcional)
   - ✅ Command Line Tools (recomendado)
   - Clique em **"Next"**

4. **Data Directory**:
   - Mantenha o padrão: `C:\Program Files\PostgreSQL\17\data`
   - Clique em **"Next"**

5. **Password**:
   - **IMPORTANTE**: Defina uma senha para o usuário `postgres`
   - **ANOTE ESTA SENHA** - você vai precisar dela!
   - Exemplo: `postgres123` (ou uma senha mais segura)
   - Clique em **"Next"**

6. **Port**:
   - Mantenha o padrão: **5432**
   - Clique em **"Next"**

7. **Advanced Options**:
   - **Locale**: Deixe como padrão ou selecione `Portuguese, Brazil`
   - Clique em **"Next"**

8. **Pre Installation Summary**: Clique em **"Next"**

9. **Ready to Install**: Clique em **"Next"**

10. **Installing**: Aguarde a instalação (pode levar alguns minutos)

11. **Completing Setup**:
    - ✅ Deixe marcado "Launch Stack Builder" (opcional)
    - Clique em **"Finish"**

### Passo 3: Verificar Instalação

1. **Abra o PowerShell** (como Administrador, se necessário)

2. **Verifique se o PostgreSQL está instalado:**

```powershell
# Adicionar PostgreSQL ao PATH (se não estiver)
$env:Path += ";C:\Program Files\PostgreSQL\17\bin"

# Ou adicione permanentemente no PATH do sistema:
# Sistema → Configurações avançadas → Variáveis de ambiente → Path → Adicionar:
# C:\Program Files\PostgreSQL\17\bin

# Testar se psql funciona
psql --version
```

### Passo 4: Criar Banco de Dados

1. **Abra o pgAdmin 4** (deve ter sido instalado)
   - Ou execute no PowerShell:

```powershell
# Conectar ao PostgreSQL
psql -U postgres
```

2. **Digite a senha que você criou durante a instalação**

3. **Criar o banco de dados:**

```sql
CREATE DATABASE digitalmkt;
\q
```

### Passo 5: Configurar no Backend

1. **Abra o arquivo `backend/.env`**

2. **Configure a DATABASE_URL:**

```env
DATABASE_URL=postgresql://postgres:SUA_SENHA@localhost:5432/digitalmkt
```

**Substitua `SUA_SENHA` pela senha que você criou durante a instalação.**

Exemplo:
```env
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/digitalmkt
```

### Passo 6: Executar Migrations

No terminal, dentro da pasta `backend`:

```powershell
cd backend
npm run prisma:migrate
```

Quando perguntar o nome da migration, digite: `init`

### Passo 7: Testar

Inicie o backend:

```powershell
npm run dev
```

Deve aparecer:
```
Server running on port 5000
Connected to PostgreSQL database
```

---

## Opção 2: Chocolatey (Mais Rápido, se você tem Chocolatey)

Se você tem Chocolatey instalado:

```powershell
# Instalar PostgreSQL
choco install postgresql --params '/Password:postgres123'

# Adicionar ao PATH
$env:Path += ";C:\Program Files\PostgreSQL\17\bin"
```

Depois siga os passos 4-7 acima.

---

## Verificar se PostgreSQL está Rodando

### Verificar serviço:

1. Pressione `Win + R`
2. Digite: `services.msc`
3. Procure por **"postgresql-x64-17"** (ou versão instalada)
4. Verifique se está **"Running"**

Se não estiver rodando, clique com botão direito → **Start**

### Ou pelo PowerShell:

```powershell
Get-Service -Name postgresql*
```

---

## Comandos Úteis

### Iniciar/Parar o PostgreSQL:

```powershell
# Iniciar
Start-Service postgresql-x64-17

# Parar
Stop-Service postgresql-x64-17

# Reiniciar
Restart-Service postgresql-x64-17
```

### Conectar via psql:

```powershell
psql -U postgres -d digitalmkt
```

### Criar banco de dados (se não criou):

```powershell
psql -U postgres -c "CREATE DATABASE digitalmkt;"
```

---

## Troubleshooting

### Erro: "psql não é reconhecido"

**Adicionar ao PATH permanentemente:**

1. Pressione `Win + X` → **"Sistema"**
2. Clique em **"Configurações avançadas do sistema"**
3. Clique em **"Variáveis de Ambiente"**
4. Em **"Variáveis do sistema"**, selecione **Path** → **Editar**
5. Clique em **"Novo"**
6. Adicione: `C:\Program Files\PostgreSQL\17\bin` (ajuste a versão)
7. Clique em **OK** em todas as janelas
8. **Feche e reabra o PowerShell**

### Erro: "senha não funciona"

- A senha é a que você criou durante a instalação
- Por padrão, o usuário é `postgres`
- Se esqueceu, pode redefinir: Settings → Database → Reset password no pgAdmin

### Erro: "porta 5432 já está em uso"

Algo já está usando a porta 5432. Opções:

1. **Parar o serviço conflitante**
2. **Usar outra porta** (modifique no `.env`)

---

## Verificar Conexão (Antes de Continuar)

Após configurar o `.env`, teste a conexão:

```powershell
cd backend
npm run check:db
```

Se aparecer `✅ Conexão estabelecida com sucesso!`, está tudo certo!

---

## Próximos Passos

Após instalar e configurar:

1. ✅ PostgreSQL instalado e rodando
2. ✅ Banco `digitalmkt` criado
3. ✅ `DATABASE_URL` configurado no `.env`
4. ✅ Conexão testada (`npm run check:db`)
5. ✅ Migrations executadas (`npm run prisma:migrate`)
6. ✅ Backend iniciado (`npm run dev`)

Pronto! Seu PostgreSQL está configurado e funcionando! 🎉
