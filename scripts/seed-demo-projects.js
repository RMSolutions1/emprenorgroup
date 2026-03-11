/**
 * Inserta en la BD todos los proyectos de muestra que aparecen en el sitio.
 * Así en Dashboard → Proyectos se listan todos y se pueden editar, cambiar imagen, etc.
 * Uso: node scripts/seed-demo-projects.js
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

function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function mapCategoryToDivision(category) {
  const m = {
    'construcción': 'arquitectura-construccion',
    'ingeniería': 'ingenieria',
    'viviendas': 'viviendas',
    'refrigeración': 'refrigeracion',
    'electricidad': 'soluciones-electricas',
  };
  return m[category] || null;
}

const DEMO_PROJECTS = [
  { title: 'Centro Comercial Plaza Norte', description: 'Construcción integral de centro comercial de 15.000 m² con instalaciones eléctricas de media tensión. Buenos Aires, Argentina.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', category: 'construcción', order_index: 0 },
  { title: 'Complejo Industrial Metalúrgico', description: 'Instalaciones eléctricas industriales y sistemas de gas para complejo metalúrgico de gran escala. Córdoba, Argentina.', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80', category: 'ingeniería', order_index: 1 },
  { title: 'Residencial Torres del Río', description: 'Construcción de torres residenciales con instalaciones sanitarias y eléctricas completas. Rosario, Argentina.', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80', category: 'viviendas', order_index: 2 },
  { title: 'Hospital Regional San Martín', description: 'Instalaciones especializadas para centro de salud con sistemas de emergencia y backup. Mendoza, Argentina.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80', category: 'construcción', order_index: 3 },
  { title: 'Edificio Corporativo Norte', description: '12 pisos, estructura de hormigón, fachada vidriada.', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80', category: 'construcción', order_index: 4 },
  { title: 'Nave industrial logística', description: 'Nave de 5.000 m² con oficinas y dock levelers.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80', category: 'construcción', order_index: 5 },
  { title: 'Conjunto residencial Las Palmas', description: '48 departamentos en 4 torres con amenities.', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80', category: 'construcción', order_index: 6 },
  { title: 'Centro comercial y oficinas', description: 'Mix uso: retail, food court y torre de oficinas.', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80', category: 'construcción', order_index: 7 },
  { title: 'Estructura nave industrial', description: 'Cálculo y proyecto de estructura metálica para nave de 8.000 m².', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80', category: 'ingeniería', order_index: 8 },
  { title: 'Subestación eléctrica', description: 'Proyecto y supervisión de subestación transformadora.', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80', category: 'ingeniería', order_index: 9 },
  { title: 'Planta de proceso', description: 'Layout y especificaciones técnicas de planta industrial.', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd716?w=800&q=80', category: 'ingeniería', order_index: 10 },
  { title: 'Cámara frigorífica industrial', description: 'Cámara de -25°C para productos congelados, 500 m³.', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80', category: 'refrigeración', order_index: 11 },
  { title: 'HVAC centro comercial', description: 'Sistema centralizado para 15.000 m² de superficie.', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&q=80', category: 'refrigeración', order_index: 12 },
  { title: 'Cadena de frío logística', description: 'Diseño e instalación de cadena de frío para distribución.', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80', category: 'refrigeración', order_index: 13 },
  { title: 'Subestación transformadora', description: 'Proyecto y ejecución de subestación para planta industrial.', image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80', category: 'electricidad', order_index: 14 },
  { title: 'Tableros de distribución', description: 'Fabricación e instalación de tableros para edificio corporativo.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80', category: 'electricidad', order_index: 15 },
  { title: 'Instalación industrial', description: 'Fuerza motriz, control y automatización para nave industrial.', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd716?w=800&q=80', category: 'electricidad', order_index: 16 },
];

async function run() {
  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });
  let inserted = 0;
  let skipped = 0;
  try {
    for (const p of DEMO_PROJECTS) {
      const slug = slugify(p.title);
      const division_slug = mapCategoryToDivision(p.category);
      const check = await pool.query('SELECT id FROM projects WHERE slug = $1', [slug]);
      if (check.rows.length > 0) {
        skipped++;
        continue;
      }
      await pool.query(
        `INSERT INTO projects (title, slug, description, image_url, division_slug, order_index, active)
         VALUES ($1, $2, $3, $4, $5, $6, 1)`,
        [p.title, slug, p.description || null, p.image || null, division_slug, p.order_index]
      );
      inserted++;
      console.log('Insertado:', p.title);
    }
    console.log('\nProyectos de muestra: ' + inserted + ' insertados, ' + skipped + ' ya existían (slug duplicado).');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

run();
