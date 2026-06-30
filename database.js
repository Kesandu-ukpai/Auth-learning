const {Pool} = require("pg");

console.log('Password type:', typeof process.env.DB_PASSWORD);
console.log('Password value:', JSON.stringify(process.env.DB_PASSWORD));

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST ,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,  
  port: process.env.DB_PORT,
});

pool.query('SELECT NOW()')
  .then(() => console.log('✅ Connected to PostgreSQL'))
  .catch((err) => {
    console.error('❌ Database connection failed:', err.message);
    process.exit(1);
  });

pool.on('error', (err) => {
  console.error('Unexpected pool error:', err);
});

module.exports = pool;