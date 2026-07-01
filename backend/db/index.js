import pkg from "pg";
const { Pool } = pkg;

console.log("DEBUG creating pool with:");
console.log("  DB_HOST =", process.env.DB_HOST);
console.log("  DB_PORT =", process.env.DB_PORT);
console.log("  DB_USER =", process.env.DB_USER ? '***present***' : 'undefined');
console.log("  DB_NAME =", process.env.DB_NAME);

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: { rejectUnauthorized: false }
});

export default pool;

