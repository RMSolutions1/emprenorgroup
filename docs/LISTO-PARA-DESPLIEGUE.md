# ¿Estamos listos para despliegue?

**Sí.** El proyecto compila, las variables de entorno están documentadas y el flujo de despliegue está definido.

## Checklist pre-despliegue

| Requisito | Estado |
|-----------|--------|
| Build `npm run build` | ✅ Pasa sin errores |
| Base de datos | Neon (PostgreSQL): schema + migraciones 001–004 |
| Variables en Vercel | `DATABASE_URL` (o `POSTGRES_URL`), `JWT_SECRET`, opcional `BLOB_READ_WRITE_TOKEN` |
| Primer admin | Se crea en **/login/setup** después del primer deploy |
| `.env.local` no en Git | ✅ Incluido en `.gitignore` (`.env*.local`) |

## Pasos para desplegar

1. **Neon**: Ejecutar `database/schema-neon.sql` y luego las migraciones 001, 002, 003 y 004 (desde tu PC con `node scripts/run-migration.js <nombre>` o copiando el SQL en el editor de Neon).
2. **Vercel**: Añadir variables de entorno (ver `docs/DESPLIEGUE.md`).
3. **Deploy**: Conectar el repo a Vercel y desplegar (o push a la rama conectada).
4. **Post-deploy**: Abrir `https://tu-dominio.vercel.app/login/setup` y crear el primer administrador.

## Nota de seguridad

Tu `.env.local` contiene credenciales reales (Neon, JWT, Blob). **No lo subas a GitHub.** En Vercel usa solo las variables configuradas en el panel; puedes crear un `JWT_SECRET` nuevo para producción (por ejemplo `openssl rand -base64 32`).

## Detalle

- **DESPLIEGUE.md**: Instrucciones completas de despliegue (BD, variables, primer admin).
- **DESPLIEGUE-GRATIS-VERCEL.md**: Guía paso a paso con GitHub y Vercel (algunos nombres de variables pueden estar desactualizados; seguir DESPLIEGUE.md para Neon y variables actuales).
