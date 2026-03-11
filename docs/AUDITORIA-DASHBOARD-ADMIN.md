# Auditoría del Dashboard Admin – Qué falta para administrar el 100% del sitio

**Fecha:** Marzo 2026  
**Objetivo:** Identificar duplicidad de fuentes de datos, contenido no administrable y gaps para que el dashboard permita administrar el 100% de la web y actividades.

---

## 1. Resumen ejecutivo

| Área | Estado | Observación |
|------|--------|-------------|
| **Datos que el sitio SÍ lee desde BD** | Parcial | Servicios, proyectos y blog se usan desde BD en home y listados cuando hay datos. |
| **Datos que el dashboard edita pero el sitio NO usa** | Crítico | Configuración y oficinas se guardan en BD pero el sitio sigue usando `constants.ts`. |
| **Contenido 100% hardcodeado sin admin** | Crítico | Home (stats, testimonios, proceso, sectores), FAQ, todas las divisiones, Grupo Emprenor, detalle de servicios. |
| **Solicitudes / cotizaciones** | Parcial | Solo la calculadora envía a BD; los formularios de cotización por división no guardan nada. |
| **Estadísticas del dashboard** | Falso | Los números del panel principal (12, 5, 8, 24) están hardcodeados. |

Para administrar el **100%** del sitio hace falta: (1) que el sitio público consuma configuración y oficinas desde BD, (2) módulos de admin para home, FAQ, contenidos por división y (3) unificar envío de cotizaciones y estadísticas reales.

---

## 2. Qué administra hoy el dashboard (y qué usa realmente el sitio)

### 2.1 Contactos ✅

- **Dashboard:** listado, edición, estados (nuevo / leído / respondido / archivado), notas.
- **Sitio:** formulario de contacto envía a `/api/contacts`.
- **Conclusión:** Operativo. Los cambios en el dashboard reflejan la realidad.

### 2.2 Solicitudes (cotizaciones) ⚠️

- **Dashboard:** listado y edición desde tabla `requests` vía `/api/requests` y `/api/admin/requests`.
- **Sitio:**
  - **Calculadora** (`/calculadora`): envía a `/api/requests` → sí crea solicitudes.
  - **Formularios de cotización** por división (ej. `/viviendas/cotizacion`, `/refrigeracion/cotizacion`): **no envían a ningún API**; solo muestran “Hemos recibido su solicitud” sin guardar.
- **Falta:** Que los formularios de cotización por división envíen a `/api/requests` (o equivalente) para que aparezcan en el dashboard.

### 2.3 Servicios ✅ (parcial)

- **Dashboard:** CRUD sobre tabla `services`.
- **Sitio:** Home usa `getPublicServices()` desde BD; si hay registros, muestra esas tarjetas.
- **Problema:** El **menú y footer** (lista de divisiones) siguen usando `SERVICIOS` de `lib/constants.ts`. Aunque edites servicios en el dashboard, la navegación no cambia hasta que el layout lea servicios desde BD o desde una API pública.

### 2.4 Proyectos ✅ (parcial)

- **Dashboard:** CRUD sobre `projects` (con subida de imagen vía Vercel Blob).
- **Sitio:** Home y `/proyectos` usan `getPublicProjects()` cuando la BD tiene datos; si no, home usa `FEATURED_PROJECTS` de `home-data.ts`.
- **Conclusión:** Lo que se administra en proyectos sí impacta en la web cuando hay datos en BD.

### 2.5 Blog ✅

- **Dashboard:** CRUD sobre `blog_posts`.
- **Sitio:** `/blog` usa `getPublicBlogPosts()` desde BD.
- **Conclusión:** Operativo.

### 2.6 Oficinas ❌ (desconectado)

- **Dashboard:** CRUD sobre tabla `offices`.
- **Sitio:** Páginas como `/contacto` y `/nosotros` usan **`OFFICES` de `lib/constants.ts`**, no la BD.
- **Conclusión:** Editar oficinas en el dashboard **no cambia** lo que ve el usuario. Falta que el sitio consuma oficinas desde BD (o API pública).

### 2.7 Configuración del sitio ❌ (desconectado)

- **Dashboard:** Edición de `site_config` (nombre, teléfono, email, horario, dirección, etc.) vía `/api/admin/site-config`.
- **Sitio:** Layout, navbar, footer, contacto, login, calculadora, etc. usan **`SITE_CONFIG` de `lib/constants.ts`**.
- **Conclusión:** Cambiar “Configuración” en el dashboard **no afecta** al sitio. Falta que el sitio use `getPublicSiteConfig()` (o API) en layout y páginas relevantes.
- **Además:** En código se usa `SITE_CONFIG.locationShort` (ej. TopBar); ese key no está en el formulario de configuración del dashboard (no existe en `site_config` ni en CONFIG_KEYS).

### 2.8 Usuarios ✅

- **Dashboard:** CRUD de usuarios y roles.
- **Sitio:** Login y permisos usan la BD.
- **Conclusión:** Operativo.

---

## 3. Contenido 100% hardcodeado (sin módulo en el dashboard)

Todo esto solo se puede cambiar editando código, no desde el panel.

### 3.1 Página de inicio (`lib/home-data.ts`)

- **STATS:** “500+ proyectos”, “15+ años”, “50+ profesionales”, “98% clientes satisfechos”.
- **SECTORS:** Residencial, Comercial, Industrial, etc. (título, descripción, icono).
- **ADVANTAGES:** Ventajas (ítems con título, descripción, icono).
- **WORK_PROCESS:** Pasos del proceso (consulta, presupuesto, ejecución, calidad, entrega).
- **TESTIMONIALS_HOME:** Testimonios de clientes.
- **FEATURED_PROJECTS:** Proyectos destacados cuando la BD no devuelve proyectos.
- **CLIENT_LOGOS:** Textos de “logos” de clientes (ej. “Gobierno de Salta”).

**Falta:** Módulo “Contenido Home” (o “Landing”) para editar stats, sectores, ventajas, proceso, testimonios y proyectos destacados de respaldo.

### 3.2 FAQ (`lib/faq-data.ts`)

- **FAQ_ITEMS:** Preguntas y respuestas que se muestran en home y posiblemente en contacto.

**Falta:** Módulo “Preguntas frecuentes” (CRUD) y que el sitio lea desde BD o API.

### 3.3 Página Grupo Emprenor (`lib/grupo-emprenor-data.ts`)

- Contenido de la página `/grupo-emprenor` (textos, bloques, etc.).

**Falta:** Módulo “Grupo Emprenor” o “Páginas institucionales” para editar ese contenido desde el dashboard.

### 3.4 Divisiones (mini-sitios por servicio)

Cada división usa su propio archivo de datos; **nada de esto se administra desde el dashboard:**

| División | Archivo | Contenido típico |
|----------|---------|-------------------|
| Arquitectura y Construcción | `lib/arquitectura-data.ts` | Servicios, proyectos, metodología, textos por sección |
| Ingeniería | `lib/ingenieria-data.ts` | Servicios, proyectos, sectores, innovación |
| Refrigeración | `lib/refrigeracion-data.ts` | Servicios, proyectos, áreas, proceso, galería |
| Viviendas | `lib/viviendas-data.ts` | Servicios, modelos, ventajas, proceso, galería |
| Solución Integral (Mantenimiento) | `lib/solucion-integral-data.ts` | Servicios, áreas, proceso, galería |
| Soluciones Eléctricas | `lib/soluciones-electricas-data.ts` | Servicios, proyectos, áreas, proceso |

**Falta:** Opción A) Un módulo por división (“Contenido – Arquitectura”, “Contenido – Ingeniería”, etc.) con bloques editables (servicios, proyectos, textos, galerías). Opción B) Un modelo de “páginas/secciones” reutilizable por división y administrable desde un solo módulo.

### 3.5 Servicios – detalle (`lib/servicios-detalle-data.ts`, `lib/all-services-data.ts`)

- Contenido de `/servicios` y `/servicios/[slug]` (beneficios, descripción larga por slug, etc.).

**Falta:** Que el detalle de cada servicio (textos, beneficios) sea editable desde el dashboard (la tabla `services` ya tiene campos como `description`, `long_description`; verificar si el front ya los usa o sigue usando los archivos estáticos).

### 3.6 Navegación

- **MAIN_NAV** y **SERVICIOS** en `lib/constants.ts` definen el menú principal y la lista de divisiones en header/footer.

**Falta:** O bien que el layout lea servicios (y si aplica “menú”) desde BD/API, o un módulo “Menú / Navegación” que persista en BD y el layout lo consuma.

---

## 4. Otras inconsistencias y mejoras

### 4.1 Estadísticas del panel principal

- En `/dashboard/admin` las tarjetas muestran valores fijos: “12”, “5”, “8”, “24” y textos como “+3 esta semana”.
- **Falta:** Que esos números vengan de la BD (conteo de contactos nuevos, solicitudes pendientes, proyectos activos, etc.) vía API o server props.

### 4.2 Mensaje de “Acciones pendientes”

- Texto fijo: “Tienes 5 solicitudes de cotización sin responder y 3 mensajes de contacto nuevos.”
- **Falta:** Sustituir por datos reales (conteos de `requests` y `contacts` por estado).

### 4.3 Configuración – clave `locationShort`

- El sitio usa `SITE_CONFIG.locationShort` (ej. TopBar: “Salta, Argentina”).
- No existe en la tabla `site_config` ni en el formulario del dashboard.
- **Falta:** Añadir `locationShort` a `site_config` y al formulario de Configuración; si más adelante el sitio lee config desde BD, esta clave debe estar disponible.

### 4.4 Formularios de cotización por división

- Componente `CotizacionService`: al enviar solo hace `setSent(true)` y no llama a ningún API.
- **Falta:** Enviar el formulario a `/api/requests` (mismo esquema que la calculadora) con `source` y `service_slug` para que las solicitudes aparezcan en el dashboard y se puedan asociar a la división.

---

## 5. Checklist: qué falta para el 100%

- [ ] **Conectar configuración con el sitio:** Layout (y páginas que usen SITE_CONFIG) deben leer desde `getPublicSiteConfig()` o API pública; añadir `locationShort` a config y al formulario del dashboard.
- [ ] **Conectar oficinas con el sitio:** Contacto y Nosotros (y cualquier lista de oficinas) deben leer desde `getPublicOffices()` o API pública.
- [ ] **Conectar navegación con BD:** Menú principal y lista de servicios en header/footer desde BD o API (o módulo “Menú” que persista en BD).
- [ ] **Cotizaciones por división:** Que los formularios de cotización (CotizacionService) envíen a `/api/requests` y que el dashboard siga mostrándolos en Solicitudes.
- [ ] **Módulo Home:** Administrar stats, sectores, ventajas, proceso, testimonios, proyectos destacados de fallback y, si aplica, logos de clientes.
- [ ] **Módulo FAQ:** CRUD de preguntas/respuestas y que el sitio consuma desde BD o API.
- [ ] **Módulo Grupo Emprenor:** Edición del contenido de la página Grupo Emprenor desde el dashboard.
- [ ] **Módulos por división (o modelo único):** Editar servicios, proyectos y textos por división (arquitectura, ingeniería, refrigeración, viviendas, mantenimiento, eléctricas) sin tocar código.
- [ ] **Detalle de servicios:** Que los textos/beneficios de `/servicios/[slug]` vengan de la tabla `services` (o extensión) y se editen desde el dashboard.
- [ ] **Dashboard home con datos reales:** Contadores y mensaje de “Acciones pendientes” basados en consultas a BD (contactos, solicitudes, proyectos, etc.).

---

## 6. Orden sugerido de implementación

1. **Impacto rápido y coherencia de datos:** Conectar configuración y oficinas al sitio (layout + páginas que usan SITE_CONFIG y OFFICES) y añadir `locationShort` a config.
2. **Solicitudes completas:** Enlazar formularios de cotización por división a `/api/requests`.
3. **Panel creíble:** Estadísticas y “Acciones pendientes” con datos reales desde BD.
4. **Navegación dinámica:** Que el menú y la lista de servicios usen BD (o API).
5. **Contenido home:** Módulo para stats, testimonios, proceso, sectores, ventajas.
6. **FAQ:** Módulo FAQ y consumo desde BD/API.
7. **Divisiones y Grupo Emprenor:** Diseñar modelo de datos y módulos de admin para contenidos por división y página institucional.
8. **Detalle de servicios:** Unificar con tabla `services` y dashboard.

Con esto se cubre la administración del 100% del contenido y actividades actuales del sitio desde el dashboard.
