/**
 * Ejecuta un archivo de migración SQL en Neon.
 * Uso: node scripts/run-migration.js 001-dashboard-full
 */

const path = require('path');
const fs = require('fs');
const { Pool } = require('pg');

const projectRoot = path.resolve(__dirname, '..');

function loadEnvLocal() {
  const envPath = path.join(projectRoot, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))
      value = value.slice(1, -1);
    process.env[key] = value;
  }
}

loadEnvLocal();

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.POSTGRES_PRISMA_URL;
if (!connectionString) {
  console.error('Falta DATABASE_URL o POSTGRES_URL en .env.local');
  process.exit(1);
}

const name = process.argv[2] || '001-dashboard-full';
const sqlPath = path.join(projectRoot, 'database', 'migrations', name + '.sql');
if (!fs.existsSync(sqlPath)) {
  console.error('No existe:', sqlPath);
  process.exit(1);
}

const sql = fs.readFileSync(sqlPath, 'utf8');

async function run() {
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });
  try {
    await pool.query(sql);
    console.log('Migración', name, 'ejecutada correctamente.');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

run();
