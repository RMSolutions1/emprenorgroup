-- Imagen opcional por servicio para listados y detalle
-- Ejecutar: node scripts/run-migration.js 005-services-image-url

ALTER TABLE services ADD COLUMN IF NOT EXISTS image_url TEXT;
