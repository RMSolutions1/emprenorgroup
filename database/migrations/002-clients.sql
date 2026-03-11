-- Clientes / logos para la sección "Clientes que confían en nosotros"
-- Ejecutar: node scripts/run-migration.js 002-clients

CREATE TABLE IF NOT EXISTS clients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  logo_url VARCHAR(512),
  order_index INTEGER NOT NULL DEFAULT 0,
  active SMALLINT NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_clients_order ON clients(order_index ASC);
CREATE INDEX IF NOT EXISTS idx_clients_active ON clients(active);

-- Trigger updated_at
CREATE OR REPLACE FUNCTION set_clients_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS clients_updated ON clients;
CREATE TRIGGER clients_updated BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION set_clients_updated_at();

-- Seed solo si la tabla está vacía
INSERT INTO clients (name, logo_url, order_index)
SELECT * FROM (VALUES
  ('Gobierno de Salta', NULL::VARCHAR, 1),
  ('YPF', NULL::VARCHAR, 2),
  ('Pan American Energy', NULL::VARCHAR, 3),
  ('ENARGAS', NULL::VARCHAR, 4),
  ('Ledesma', NULL::VARCHAR, 5),
  ('Aluar', NULL::VARCHAR, 6)
) AS v(name, logo_url, order_index)
WHERE NOT EXISTS (SELECT 1 FROM clients LIMIT 1);
