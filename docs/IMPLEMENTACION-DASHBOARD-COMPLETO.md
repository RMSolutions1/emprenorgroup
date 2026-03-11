# Implementación: control total del sitio desde el dashboard

**Fecha:** Marzo 2026

## 1. Configuración y oficinas conectadas al sitio

- **Layout raíz** (`app/layout.tsx`): obtiene en servidor `getPublicSiteConfig()`, `getPublicOffices()` y `getPublicServices()` y los inyecta en `<SiteConfigProvider>`.
- **Contexto** (`lib/site-config-context.tsx`): `useSiteConfig()`, `useOffices()`, `usePublicServices()` con fallback a `constants` si la BD falla o está vacía.
- **TopBar, Navbar, Footer**: usan el contexto (config, oficinas, servicios). Lo que se edita en el dashboard de Configuración y Oficinas se refleja en el sitio.
- **Página Contacto** (`app/contacto/page.tsx`): usa `useSiteConfig()` y `useOffices()` para datos y lista de oficinas.
- **Página Nosotros** (`app/nosotros/page.tsx`): usa `getPublicSiteConfig()` y `getPublicOffices()` en servidor (con fallback).
- **Campo `locationShort`**: añadido a `site_config` (migración), al formulario de Configuración del dashboard y al TopBar vía config.

## 2. Formularios de cotización por división

- **CotizacionService** (`components/service-pages/CotizacionService.tsx`): envía por POST a `/api/requests` con `source: 'cotizacion'`, `service_slug`, nombre, email, teléfono y mensaje. Las solicitudes aparecen en **Dashboard → Solicitudes**.

## 3. Estadísticas reales del dashboard

- **API** `GET /api/admin/stats`: devuelve conteos de contactos, contactos nuevos, solicitudes, solicitudes pendientes, proyectos activos y artículos de blog.
- **Panel principal** (`app/dashboard/admin/page.tsx`): consume esa API y muestra números reales; el aviso “Acciones pendientes” solo se muestra cuando hay solicitudes o contactos nuevos.

## 4. Navegación dinámica (servicios desde BD)

- Los **servicios** del menú y del footer salen del contexto (BD). Si la BD tiene la tabla `services` con datos, se usan; si no, se usa el fallback de `constants`.
- El **Navbar** usa `usePublicServices()` para el desplegable “Servicios” y el subtítulo de división.

## 5. FAQ administrable

- **Tabla** `faq` (id, question, answer, order_index) creada en la migración `001-dashboard-full`.
- **API pública** `GET /api/public/faq`: lista de FAQ para el sitio.
- **API admin** `GET/POST /api/admin/faq` y `PATCH/DELETE /api/admin/faq/[id]`: CRUD.
- **Dashboard** `/dashboard/admin/faq`: listado, alta, edición y eliminación de preguntas.
- **Home**: la sección de FAQ usa `getPublicFaq()`; si hay datos en BD se muestran, si no se usa el fallback de `lib/faq-data.ts`.

## 6. Servicio por slug (contenido desde BD)

- **getPublicServiceBySlug(slug)** en `lib/public-data.ts`: devuelve un servicio por `slug` (incluye `long_description`).
- **Página** `/servicios/[slug]`: si existe el servicio en la BD, usa su `description` y `long_description`; si no, usa los datos estáticos de `ALL_SERVICES` y `servicios-detalle-data`.

## 7. Migración ejecutada

- **Script** `scripts/run-migration.js`: ejecuta `database/migrations/001-dashboard-full.sql`.
- **Contenido de la migración**:
  - Inserción de `locationShort` en `site_config` (si no existe).
  - Creación de tablas `faq`, `site_content`, `division_content`.
  - Seed inicial de FAQ (solo si la tabla está vacía).

## Cómo usar

1. **Configuración del sitio**  
   Dashboard → Configuración. Editar nombre, teléfono, email, horario, dirección, **Ubicación breve (TopBar)**, etc. El sitio público (TopBar, Footer, Contacto, etc.) usa estos datos.

2. **Oficinas**  
   Dashboard → Oficinas. Las páginas Contacto y Nosotros muestran la lista desde la BD.

3. **Cotizaciones**  
   Los formularios de cotización de cada división (viviendas, refrigeración, etc.) envían a Solicitudes. Gestionar en Dashboard → Solicitudes.

4. **FAQ**  
   Dashboard → FAQ. Añadir/editar/eliminar preguntas. La home muestra las de la BD o el fallback estático.

5. **Servicios**  
   Dashboard → Servicios. Los servicios activos se usan en el menú, footer y home. En cada servicio se puede usar “Descripción larga” para el detalle en `/servicios/[slug]`.

6. **Estadísticas**  
   El panel principal del dashboard muestra conteos reales y el aviso de acciones pendientes según contactos y solicitudes nuevos.

## Pendiente (opcional para una fase 2)

- **Contenido Home**: módulo para editar stats, testimonios, proceso, sectores y ventajas desde el dashboard (tabla `site_content` ya creada).
- **Grupo Emprenor**: edición del contenido de la página desde el dashboard.
- **Contenido por división**: edición de textos por división (tabla `division_content` ya creada).

Para ejecutar la migración en otro entorno:

```bash
node scripts/run-migration.js 001-dashboard-full
```
