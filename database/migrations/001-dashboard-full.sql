-- Migración: contenido administrable (FAQ, home, divisiones, locationShort)
-- Ejecutar una vez en Neon: node scripts/run-migration.js 001-dashboard-full

-- locationShort en site_config (si no existe)
INSERT INTO site_config (config_key, config_value) VALUES
  ('locationShort', 'Salta, Argentina')
ON CONFLICT (config_key) DO NOTHING;

-- FAQ
CREATE TABLE IF NOT EXISTS faq (
  id SERIAL PRIMARY KEY,
  question VARCHAR(512) NOT NULL,
  answer TEXT NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_faq_order ON faq(order_index ASC);

-- Contenido genérico por clave (home, grupo_emprenor, etc.)
CREATE TABLE IF NOT EXISTS site_content (
  id SERIAL PRIMARY KEY,
  content_key VARCHAR(64) NOT NULL UNIQUE,
  content_value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Contenido por división y sección (arquitectura servicios, proyectos, etc.)
CREATE TABLE IF NOT EXISTS division_content (
  id SERIAL PRIMARY KEY,
  division_slug VARCHAR(64) NOT NULL,
  section_key VARCHAR(64) NOT NULL,
  content_value JSONB NOT NULL DEFAULT '[]',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(division_slug, section_key)
);

CREATE INDEX IF NOT EXISTS idx_division_content_slug ON division_content(division_slug);

-- Seed FAQ desde datos típicos (solo si está vacía)
INSERT INTO faq (question, answer, order_index)
SELECT * FROM (VALUES
  ('¿Qué área geográfica cubren sus servicios?', 'Cubrimos Salta, Jujuy, Tucumán y Formosa (NOA). También atendemos proyectos en otras provincias según el tipo de obra. Contamos con oficinas en Salta Capital, Tartagal, Campamento Vespucio, San Miguel de Tucumán y CABA.', 1),
  ('¿Cuánto tiempo toma obtener un presupuesto?', 'Respondemos a solicitudes de cotización en menos de 24 horas. El presupuesto detallado se entrega según la complejidad del proyecto.', 2),
  ('¿Ofrecen garantías en sus trabajos?', 'Sí. Respaldamos nuestro trabajo con garantías de hasta 5 años en todos nuestros proyectos, según el tipo de servicio y pliego.', 3),
  ('¿Están certificados para trabajos en instalaciones eléctricas de alta tensión?', 'Sí. Contamos con certificaciones y habilitaciones vigentes para instalaciones de media y alta tensión (hasta 132 kV), cumpliendo normativas AEA 90364 e IRAM 2071.', 4)
) AS v(question, answer, order_index)
WHERE NOT EXISTS (SELECT 1 FROM faq LIMIT 1);
