-- Permitir URLs largas de imágenes en proyectos y blog (CDN, enlaces externos)
-- Ejecutar: node scripts/run-migration.js 004-projects-blog-image-url-length

ALTER TABLE projects ALTER COLUMN image_url TYPE TEXT;
ALTER TABLE blog_posts ALTER COLUMN image_url TYPE TEXT;
