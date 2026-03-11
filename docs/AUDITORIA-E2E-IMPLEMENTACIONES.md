# Auditoría de extremo a extremo – Estado e implementaciones faltantes

**Fecha:** Marzo 2025  
**Alcance:** Sitio público, dashboard admin, APIs, base de datos (Neon/PostgreSQL).

---

## 1. Resumen ejecutivo

| Área | Estado | Notas |
|------|--------|--------|
| Autenticación (login, setup, JWT) | ✅ Completo | Solo rol `administracion` accede al dashboard admin. |
| Dashboard admin (CRUD por sección) | ✅ Completo | Contactos, Solicitudes, Servicios, Proyectos, Blog, FAQ, Clientes, Oficinas, Usuarios, Configuración. |
| Sitio público ↔ BD | ✅ Conectado | Home, proyectos, blog, FAQ, clientes, oficinas, config y servicios (contexto) desde BD. |
| Formularios públicos → BD | ✅ Funcional | Contacto → `contacts`; cotización/calculadora → `requests`. |
| APIs públicas (/api/public/*) | ⚠️ No usadas en el sitio | Existen pero el sitio usa solo datos en servidor (getPublic*). |
| Tablas `site_content` / `division_content` | ❌ No implementadas | Creadas en migración 001, sin API ni UI. |
| Longitud de URLs de imágenes | ⚠️ Parcial | `clients.logo_url` ya TEXT; `projects.image_url` y `blog_posts.image_url` siguen VARCHAR(512). |
| Página /servicios (listado) | ✅ Conectado | Usa `getPublicServices()`; fallback a constantes si BD vacía. |

---

## 2. Flujos verificados

### 2.1 Autenticación

- **POST /api/auth/setup**: Crea el primer usuario admin (solo si no hay usuarios). Usado en `/login/setup`.
- **POST /api/auth/login**: Devuelve JWT y datos de usuario; redirección a `/dashboard/admin` si rol es `administracion`.
- **GET /api/auth/me**: Comprueba token; el layout del admin redirige a `/login` si falla o si el rol no es administración.
- **Autorización en APIs**: `requireAdmin(request)` en todas las rutas bajo `/api/admin/*`, y en GET de `/api/contacts` y GET de `/api/requests`.

### 2.2 Dashboard → API → BD

| Página admin | GET (listar) | POST/PATCH/DELETE | Tabla BD |
|-------------|--------------|-------------------|----------|
| Contactos | GET /api/contacts | PATCH /api/admin/contacts/[id] | contacts |
| Solicitudes | GET /api/requests | PATCH /api/admin/requests/[id] | requests |
| Servicios | GET /api/admin/services | POST/PATCH/DELETE /api/admin/services(/[id]) | services |
| Proyectos | GET /api/admin/projects | POST/PATCH/DELETE /api/admin/projects(/[id]) | projects |
| Blog | GET /api/admin/blog | POST/PATCH/DELETE /api/admin/blog(/[id]) | blog_posts |
| FAQ | GET /api/admin/faq | POST/PATCH/DELETE /api/admin/faq(/[id]) | faq |
| Clientes | GET /api/admin/clients | POST/PATCH/DELETE /api/admin/clients(/[id]) | clients |
| Oficinas | GET /api/admin/offices | POST/PATCH/DELETE /api/admin/offices(/[id]) | offices |
| Usuarios | GET /api/admin/users | POST /api/admin/users, PATCH/DELETE /api/admin/users/[id] | users |
| Configuración | GET /api/admin/site-config | PATCH /api/admin/site-config | site_config |
| Stats | GET /api/admin/stats | — | Varias tablas |

Todos estos flujos están implementados y utilizan la BD (PostgreSQL vía `getPool()` con conversión de placeholders `?` a `$1,$2,...`).

### 2.3 Sitio público → datos

- **Layout raíz**: `getPublicSiteConfig()`, `getPublicOffices()`, `getPublicServices()` → `SiteConfigProvider` (config, oficinas, servicios para TopBar, Navbar, Footer, Contacto, etc.).
- **Home**: `getPublicServices()`, `getPublicProjects()`, `getPublicFaq()`, `getPublicClients()` → servicios, proyectos destacados, FAQ, clientes/logos. Con fallbacks a constantes/datos estáticos cuando la BD no devuelve datos.
- **/proyectos**: `getPublicProjects()` → listado; si no hay proyectos en BD se usan listas estáticas.
- **/blog**: `getPublicBlogPosts()` → listado; **/blog/[slug]**: `getPublicBlogPostBySlug(slug)` → detalle (con fallback a entradas estáticas).
- **/servicios/[slug]**: `getPublicServiceBySlug(slug)` para descripción y `long_description`; el listado de slugs y la estructura de la página siguen apoyados en `ALL_SERVICES` y datos estáticos.
- **/servicios**: Listado completo de servicios desde `getPublicServices()` (BD); si no hay resultados se usan `SERVICIOS` y `ALL_SERVICES` como fallback. Imágenes desde `service.image_url` o `getServicioHeroImage(slug)`.

### 2.4 Formularios públicos → BD

- **Contacto** (`/contacto`): POST /api/contacts → INSERT en `contacts` (sin auth).
- **Cotización** (componente `CotizacionService`): POST /api/requests con `source: 'cotizacion'` y `service_slug`.
- **Calculadora** (`/calculadora`): POST /api/requests con `source: 'calculadora'`.

---

## 3. Implementaciones faltantes o incompletas

### 3.1 Críticas / recomendadas

1. **URLs largas de imágenes en proyectos y blog**
   - **Problema**: `projects.image_url` y `blog_posts.image_url` son `VARCHAR(512)`. URLs de CDN o enlaces externos pueden superar 512 caracteres y provocar fallo al guardar.
   - **Acción**: Migración que altere ambas columnas a `TEXT` (igual que se hizo con `clients.logo_url` en 003).

2. **Página /servicios** *(resuelto)*
   - **Implementado**: `/servicios` consume `getPublicServices()`; si hay servicios en BD se muestran (con `image_url` e `icon`); si no, se usan `SERVICIOS` y `ALL_SERVICES` como fallback. La página de detalle `/servicios/[slug]` usa `serviceFromDb?.image_url` para el hero cuando existe.

### 3.2 Tablas sin uso (migración 001)

3. **`site_content` y `division_content`**
   - Creadas para contenido genérico por clave y por división/sección. No hay APIs ni pantallas en el dashboard que las usen.
   - **Opciones**: (a) Implementar APIs y UI para administrar estos contenidos, o (b) dejarlas para una fase posterior y documentarlas como “reservadas”.

### 3.3 Mejoras menores

4. **APIs públicas** (`/api/public/clients`, faq, blog, offices, projects, services, site-config): No son usadas por el front actual (todo se resuelve en servidor con `getPublic*`). Útiles para SPA, apps externas o caché; no bloquean el funcionamiento actual.

5. **Campo `requests.assigned_to_id`**: Existe en el esquema para asignar solicitudes a un usuario; no hay UI ni lógica de asignación en el dashboard. Opcional para una futura gestión de solicitudes.

6. **Mensajes de error en guardado (admin)**: En varias pantallas del admin, cuando el guardado falla se muestra un mensaje genérico. En Clientes ya se muestra el mensaje devuelto por la API; conviene reutilizar el mismo patrón (leer `res.json()` en error y mostrar `data.error`) en Servicios, Proyectos, Blog, FAQ, Oficinas, Configuración, Contactos y Solicitudes.

---

## 4. Esquema de BD y migraciones

- **schema-neon.sql**: Define roles, users, contacts, requests, services, projects, blog_posts, site_config, offices. No incluye `faq`, `clients`, `site_content`, `division_content` (estas se añaden en migraciones).
- **001-dashboard-full.sql**: FAQ, site_content, division_content, `locationShort` en site_config.
- **002-clients.sql**: Tabla `clients`.
- **003-clients-logo-url-length.sql**: `clients.logo_url` → TEXT.

**004-projects-blog-image-url-length.sql**: altera `projects.image_url` y `blog_posts.image_url` a TEXT. Ejecutar: `node scripts/run-migration.js 004-projects-blog-image-url-length`.

---

## 5. Checklist de verificación rápida

- [x] Login y setup funcionan; solo administración accede al admin.
- [x] Dashboard carga estadísticas reales (contactos, solicitudes, proyectos, blog).
- [x] Contactos y Solicitudes: listar, editar estado y notas.
- [x] Servicios, Proyectos, Blog, FAQ, Clientes, Oficinas, Usuarios: CRUD completo.
- [x] Configuración: leer y guardar claves de site_config (incl. locationShort).
- [x] Subida de imágenes (admin): /api/admin/upload (Vercel Blob); usada en Blog, Proyectos, Clientes.
- [x] Home, /proyectos, /blog, /blog/[slug] usan datos de la BD con fallbacks.
- [x] /servicios/[slug] usa descripción y long_description de la BD cuando existe el servicio.
- [x] Formularios de contacto, cotización y calculadora insertan en contacts/requests.
- [x] /servicios (listado) usa getPublicServices() con fallback estático.
- [ ] site_content y division_content sin uso.
- [ ] projects/blog image_url limitados a 512 caracteres (recomendado ampliar a TEXT).

---

## 6. Conclusión

El sistema está **operativo de extremo a extremo**: login, dashboard, escritura en BD desde formularios públicos y lectura desde el sitio. Las **implementaciones faltantes** relevantes son: (1) ampliar `image_url` en proyectos y blog para URLs largas (migración 004), y (2) opcionalmente dar uso a `site_content`/`division_content` o documentarlas como reservadas. El listado de `/servicios` ya se alimenta desde la BD. El resto son mejoras de consistencia (mensajes de error en admin) y uso futuro de APIs públicas.
