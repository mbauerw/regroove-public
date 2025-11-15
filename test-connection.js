const { Client } = require('pg');
require('dotenv').config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

async function test() {
  try {
    await client.connect();
    const result = await client.query('SELECT NOW()');
    console.log('✅ Connected to Neon!', result.rows[0]);
    
    const tables = await client.query(`
      SELECT tablename FROM pg_tables 
      WHERE schemaname = 'public'
    `);
    console.log('📊 Tables:', tables.rows.map(r => r.tablename));
    
    await client.end();
  } catch (err) {
    console.error('❌ Connection error:', err.message);
  }
}

test();
