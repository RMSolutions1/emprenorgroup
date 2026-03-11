# Despliegue – Grupo Emprenor

El proyecto usa **PostgreSQL en Neon** (recomendado para Vercel). Ejecute el esquema y las migraciones en Neon y configure las variables de entorno en Vercel.

- **Dominio en Vercel:** [DESPLIEGUE-CLOUD-DOMINIO.md](./DESPLIEGUE-CLOUD-DOMINIO.md) (GitHub + Vercel + DNS).
- **Tu propio VPS (Dattaweb):** [DESPLIEGUE-VPS-DATTAWEB.md](./DESPLIEGUE-VPS-DATTAWEB.md) (IP 66.97.38.130, Node + PM2 + Nginx).

## 1. Base de datos en Neon

1. Crear una base de datos en [Neon](https://neon.tech) (o usar la que ya tenga).
2. En el panel de Neon, abrir **SQL Editor**.
3. Ejecutar en este orden:
   - Todo el contenido de **`database/schema-neon.sql`** (tablas base, roles, servicios, configuración, oficinas).
   - Luego las migraciones (desde la máquina local con Node, o copiando el SQL en Neon):
     - `node scripts/run-migration.js 001-dashboard-full` (FAQ, site_content, division_content, locationShort)
     - `node scripts/run-migration.js 002-clients` (tabla clients)
     - `node scripts/run-migration.js 003-clients-logo-url-length` (logo_url TEXT)
     - `node scripts/run-migration.js 004-projects-blog-image-url-length` (image_url TEXT en projects y blog_posts)

   Para ejecutar migraciones desde tu PC necesitas `DATABASE_URL` en `.env.local` apuntando a la misma BD de producción (o una copia). Si prefieres, puede copiar el contenido de cada archivo en `database/migrations/*.sql` y ejecutarlo en el SQL Editor de Neon.

## 2. Variables de entorno (Vercel)

En **Vercel** → su proyecto → **Settings** → **Environment Variables**, añada:

| Variable | Descripción |
|----------|-------------|
| `DATABASE_URL` | URL de conexión de Neon (recomendada la **pooled** con `?sslmode=require`). Neon → Connection string. |
| `JWT_SECRET` | Clave para firmar sesiones (login). Ejemplo: `openssl rand -base64 32` |
| `BLOB_READ_WRITE_TOKEN` | Token de Vercel Blob para subir imágenes (Blog, Proyectos, Clientes). Opcional: si no se configura, la subida de imágenes en el admin fallará; el resto del sitio funciona. |

Puede usar en lugar de `DATABASE_URL` la variable `POSTGRES_URL`; la aplicación acepta ambas.

**Importante:** no suba `.env.local` al repositorio; en producción use solo las variables del panel de Vercel.

## 3. Desplegar

- Conectar el repo (GitHub, etc.) a Vercel y desplegar, o hacer push para redeploy.
- Asegurarse de que en el build estén definidas al menos `DATABASE_URL` y `JWT_SECRET`.

## 4. Crear el primer administrador

1. Abra **`https://su-dominio.vercel.app/login/setup`** (o su dominio).
2. Complete nombre, email y contraseña del primer administrador.
3. Pulse **Crear administrador**.
4. Inicie sesión en **/login** y acceda al panel en **/dashboard/admin**.

A partir de ahí puede gestionar Contactos, Solicitudes, Servicios, Proyectos, Blog, FAQ, Clientes, Oficinas, Usuarios y Configuración desde el panel.

## Resumen

1. Ejecutar **schema-neon.sql** y migraciones **001, 002, 003, 004** en Neon.  
2. Configurar **DATABASE_URL** (o **POSTGRES_URL**), **JWT_SECRET** y opcionalmente **BLOB_READ_WRITE_TOKEN** en Vercel.  
3. Desplegar la app.  
4. Ir a **/login/setup** y crear el primer administrador.
