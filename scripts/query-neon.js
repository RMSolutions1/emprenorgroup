/**
 * Ejecuta consultas de prueba contra Neon.
 * Carga variables desde .env.local.
 * Uso: node scripts/query-neon.js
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

async function run() {
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });
  try {
    console.log('--- Conexión Neon: OK ---\n');

    const { rows: roles } = await pool.query('SELECT id, slug, name FROM roles ORDER BY id');
    console.log('Tabla roles:', roles.length, 'filas');
    console.log(JSON.stringify(roles, null, 2));

    const { rows: services } = await pool.query('SELECT id, slug, title FROM services ORDER BY order_index');
    console.log('\nTabla services:', services.length, 'filas');
    console.log(JSON.stringify(services, null, 2));

    const { rows: config } = await pool.query("SELECT config_key, config_value FROM site_config WHERE config_key IN ('name', 'phone', 'email') ORDER BY config_key");
    console.log('\nSite config (muestra):');
    console.log(JSON.stringify(config, null, 2));

    const { rows: offices } = await pool.query('SELECT id, city, address FROM offices ORDER BY order_index');
    console.log('\nOficinas:', offices.length, 'filas');
    console.log(JSON.stringify(offices, null, 2));

    const { rows: counts } = await pool.query(`
      SELECT 'users' AS tabla, COUNT(*) AS total FROM users
      UNION ALL SELECT 'contacts', COUNT(*) FROM contacts
      UNION ALL SELECT 'projects', COUNT(*) FROM projects
      UNION ALL SELECT 'blog_posts', COUNT(*) FROM blog_posts
    `);
    console.log('\nConteo por tabla:');
    counts.forEach((r) => console.log('  ', r.tabla + ':', r.total));

    console.log('\n--- Consulta finalizada correctamente ---');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

run();
