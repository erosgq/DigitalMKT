// Script simples para verificar conexão com o banco de dados
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

async function checkConnection() {
  try {
    console.log('🔍 Verificando conexão com o banco de dados...');
    const dbUrl = process.env.DATABASE_URL || '';
    const maskedUrl = dbUrl.replace(/:[^:@]+@/, ':****@');
    console.log(`📍 URL: ${maskedUrl}`);
    
    const result = await pool.query('SELECT NOW(), version()');
    
    console.log('✅ Conexão estabelecida com sucesso!');
    console.log(`📅 Data/Hora do servidor: ${result.rows[0].now}`);
    console.log(`🗄️  Versão do PostgreSQL: ${result.rows[0].version.split(',')[0]}`);
    
    // Verificar se o banco existe
    const dbCheck = await pool.query(
      "SELECT datname FROM pg_database WHERE datname = 'digitalmkt'"
    );
    
    if (dbCheck.rows.length > 0) {
      console.log('✅ Banco de dados "digitalmkt" encontrado!');
    } else {
      console.log('⚠️  Banco de dados "digitalmkt" não encontrado.');
      console.log('💡 Execute: psql -U postgres -c "CREATE DATABASE digitalmkt;"');
    }
    
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao conectar ao banco de dados:');
    console.error(error.message);
    console.log('\n💡 Verifique:');
    console.log('   1. PostgreSQL está rodando?');
    console.log('   2. DATABASE_URL está correto no .env?');
    console.log('   3. Usuário e senha estão corretos?');
    await pool.end();
    process.exit(1);
  }
}

checkConnection();
