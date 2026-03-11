# Subir la app a la nube con dominio emprenor.com.ar

Esta guía lleva la aplicación a **Vercel** (recomendado para Next.js) y la deja funcionando con **emprenor.com.ar** (o www.emprenor.com.ar).

---

## Resumen de pasos

1. **Base de datos**: Neon (PostgreSQL) con schema y migraciones.
2. **Código en GitHub**: Subir el proyecto a un repositorio (si aún no está).
3. **Vercel**: Crear proyecto, conectar el repo, configurar variables de entorno.
4. **Dominio**: Añadir emprenor.com.ar en Vercel y configurar DNS.
5. **Post-despliegue**: Crear el primer administrador en `/login/setup`.

---

## 1. Base de datos (Neon)

1. Entrá a [neon.tech](https://neon.tech) y creá una cuenta (o usá la que tengas).
2. Creá un proyecto nuevo y anotá la **Connection string** (la que termina en `?sslmode=require`; si hay “pooled”, usá esa).
3. En **SQL Editor** de Neon, ejecutá en este orden:
   - Todo el contenido de **`database/schema-neon.sql`**.
   - Luego cada migración (podés copiar el SQL de cada archivo en `database/migrations/` y pegarlo en el editor, o ejecutar desde tu PC con `DATABASE_URL` apuntando a esa BD):
     - **001-dashboard-full.sql**
     - **002-clients.sql**
     - **003-clients-logo-url-length.sql**
     - **004-projects-blog-image-url-length.sql**
     - **005-services-image-url.sql** (si existe)

Si preferís ejecutar migraciones desde tu PC:

```bash
# En .env.local tené DATABASE_URL con la URL de Neon (producción o copia)
node scripts/run-migration.js 001-dashboard-full
node scripts/run-migration.js 002-clients
node scripts/run-migration.js 003-clients-logo-url-length
node scripts/run-migration.js 004-projects-blog-image-url-length
node scripts/run-migration.js 005-services-image-url
```

---

## 2. Código en GitHub

1. Creá un repositorio en [github.com](https://github.com) (ej: `emprenor-website`).
2. En la carpeta del proyecto (donde está `package.json`):

```bash
git init
git add .
git commit -m "Initial commit - sitio Emprenor"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/emprenor-website.git
git push -u origin main
```

**Importante:** No subas `.env.local`. Debe estar en `.gitignore` (ya está como `.env*.local`).

---

## 3. Proyecto en Vercel

1. Entrá a [vercel.com](https://vercel.com) e iniciá sesión (con GitHub si es posible).
2. **Add New** → **Project**.
3. **Import** el repositorio de GitHub (emprenor-website o el nombre que hayas usado).
4. **Configure Project:**
   - **Framework Preset:** Next.js (detectado automáticamente).
   - **Root Directory:** dejar por defecto.
   - **Build Command:** `npm run build` (por defecto).
   - No marques “Override” salvo que tengas algo distinto.

5. **Environment Variables** (antes de desplegar, agregá):

   | Nombre | Valor | Entorno |
   |--------|--------|---------|
   | `DATABASE_URL` | URL de conexión de Neon (Connection string, con `?sslmode=require`) | Production, Preview |
   | `JWT_SECRET` | Clave larga y aleatoria (ej: generada con `openssl rand -base64 32`) | Production, Preview |
   | `BLOB_READ_WRITE_TOKEN` | Token de Vercel Blob (opcional; para subir imágenes en el admin) | Production, Preview |

   Para **BLOB_READ_WRITE_TOKEN**: en Vercel → Storage → Create Database → Blob → crear y copiar el token.

6. **Deploy**: hacé clic en **Deploy**. Esperá a que termine el build.

Al finalizar tendrás una URL tipo `https://emprenor-website-xxx.vercel.app`. Podés probar que la app cargue bien.

---

## 4. Dominio emprenor.com.ar en Vercel

1. En Vercel: **Your Project** → **Settings** → **Domains**.
2. **Add** y escribí: **emprenor.com.ar**
3. Vercel te mostrará qué registros DNS configurar. Normalmente:
   - Para **emprenor.com.ar** (dominio raíz): un registro **A** con valor **76.76.21.21** (IP de Vercel; confirmar en el panel por si cambia).
   - O bien un **CNAME** si Vercel lo indica para tu caso (ej: **cname.vercel-dns.com**).
   - Para **www.emprenor.com.ar**: **CNAME** apuntando a **cname.vercel-dns.com** (o el que indique Vercel).

4. En el panel de tu **registrador de dominio** (donde compraste emprenor.com.ar):
   - Entrá a la sección **DNS** / **Nameservers** / **Zona DNS**.
   - Creá o editá:
     - **emprenor.com.ar** → tipo **A** → valor **76.76.21.21** (o el que ponga Vercel).
     - **www** → tipo **CNAME** → valor **cname.vercel-dns.com** (o el que ponga Vercel).
   - Guardá los cambios. La propagación puede tardar unos minutos hasta 48 horas (suele ser rápido).

5. En Vercel, en **Domains**, podés agregar también **www.emprenor.com.ar** si querés que ambas (emprenor.com.ar y www) funcionen. Vercel suele ofrecer redirección de una a la otra.

6. **SSL:** Vercel emite el certificado HTTPS automáticamente cuando el dominio apunta correctamente. No tenés que instalar nada más.

---

## 5. Después del despliegue

1. **Probar la URL de Vercel** (ej: `https://tu-proyecto.vercel.app`) y luego **https://emprenor.com.ar** cuando el DNS ya apunte.
2. **Crear el primer administrador:**
   - Abrí **https://emprenor.com.ar/login/setup** (o la URL de Vercel si el dominio aún no propagó).
   - Completá nombre, email y contraseña.
   - **Crear administrador**.
3. Iniciá sesión en **https://emprenor.com.ar/login** y entrá al panel en **https://emprenor.com.ar/dashboard/admin**.

---

## Checklist rápido

- [ ] Neon: proyecto creado, schema + migraciones ejecutadas.
- [ ] Repo en GitHub con el código (sin `.env.local`).
- [ ] Proyecto Vercel importado desde GitHub.
- [ ] Variables: `DATABASE_URL`, `JWT_SECRET` y (opcional) `BLOB_READ_WRITE_TOKEN`.
- [ ] Deploy exitoso en Vercel.
- [ ] Dominio **emprenor.com.ar** (y opcional **www**) añadido en Vercel.
- [ ] Registros DNS (A y/o CNAME) configurados en el registrador.
- [ ] Esperar propagación DNS y comprobar **https://emprenor.com.ar**.
- [ ] Ir a **/login/setup** y crear el primer admin.

---

## Si algo falla

- **Build falla:** Revisá que `DATABASE_URL` y `JWT_SECRET` estén en Environment Variables de Vercel y que la URL de Neon sea la correcta (pooled con `?sslmode=require`).
- **Dominio no carga:** Revisá los registros DNS (A/CNAME) y que apunten exactamente a lo que indica Vercel en **Settings → Domains**.
- **Error 504 o timeout:** Suele ser conexión a la BD; verificá que la IP de Vercel esté permitida en Neon (Neon suele permitir todas por defecto con SSL).

---

## Opcional: usar solo el subdominio www

Si preferís que el sitio “oficial” sea **www.emprenor.com.ar**:

1. En Vercel agregá **www.emprenor.com.ar** como dominio.
2. En DNS: **CNAME** de **www** → **cname.vercel-dns.com**.
3. En el mismo panel de Vercel podés añadir **emprenor.com.ar** y configurar redirección de **emprenor.com.ar** → **www.emprenor.com.ar**.

Así todo queda bajo **https://www.emprenor.com.ar**.
