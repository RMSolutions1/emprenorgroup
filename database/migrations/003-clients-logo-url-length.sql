-- Aumentar longitud de logo_url para permitir URLs largas (ej. enlaces directos de sitios web)
-- Ejecutar: node scripts/run-migration.js 003-clients-logo-url-length

ALTER TABLE clients ALTER COLUMN logo_url TYPE TEXT;
