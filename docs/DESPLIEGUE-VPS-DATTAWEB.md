# Despliegue en tu VPS (Dattaweb) – emprenor.com.ar

Desplegar la app Next.js en tu propio servidor:

- **IP:** 66.97.38.130  
- **Host:** vps-5753489-x.dattaweb.com  
- **Nodo:** Yoga  

La app quedará ejecutándose con **Node.js + PM2** y, opcionalmente, **Nginx** como proxy reverso (recomendado para HTTPS y dominio).

---

## 1. Requisitos en el VPS

Conectate por SSH a tu servidor:

```bash
ssh root@66.97.38.130
# o: ssh root@vps-5753489-x.dattaweb.com
# (usuario puede ser root o el que te haya dado Dattaweb)
```

Instalá (si no están):

- **Node.js 18 o 20** (LTS)
- **npm** (viene con Node)
- **PM2** (para mantener la app corriendo)
- **Nginx** (opcional, para proxy y HTTPS)

### Instalar Node.js 18 en Ubuntu/Debian

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v   # debe mostrar v20.x
npm -v
```

### Instalar PM2

```bash
sudo npm install -g pm2
```

### Instalar Nginx (recomendado)

```bash
sudo apt-get update
sudo apt-get install -y nginx
```

---

## 2. Subir el proyecto al VPS

Tienes dos opciones.

### Opción A: Clonar desde GitHub (recomendado)

En el VPS:

```bash
sudo mkdir -p /var/www
cd /var/www
# Si tenés el repo en GitHub:
sudo git clone https://github.com/TU-USUARIO/emprenor-website.git emprenor
cd emprenor
```

Si el repo es privado, configurá SSH key o token en el servidor.

### Opción B: Subir desde tu PC (Windows) con SCP

Desde **PowerShell** en tu PC (en la carpeta del proyecto, un nivel arriba de la que contiene `package.json`):

```powershell
scp -r emprenor.com.ar root@66.97.38.130:/var/www/emprenor
```

Luego en el VPS:

```bash
cd /var/www/emprenor
```

---

## 3. Variables de entorno en el VPS

Creá el archivo `.env.production` (o `.env`) en la raíz del proyecto **en el servidor**:

```bash
cd /var/www/emprenor
nano .env.production
```

Contenido (reemplazá con tus valores reales):

```env
DATABASE_URL=postgresql://usuario:password@host-neon.neon.tech/neondb?sslmode=require
JWT_SECRET=tu_clave_secreta_larga_aleatoria
NODE_ENV=production
```

- **DATABASE_URL:** La misma URL de Neon que usás en local (Connection string).
- **JWT_SECRET:** Una clave aleatoria (ej: `openssl rand -base64 32` en Linux/Mac, o generada en [randomkeygen.com](https://randomkeygen.com)).
- **BLOB_READ_WRITE_TOKEN:** No se usa en VPS (es de Vercel). Las subidas de imágenes en el admin pueden guardar URLs externas o podés implementar después almacenamiento en el mismo servidor.

Guardá: `Ctrl+O`, Enter, `Ctrl+X`.

Next.js en producción lee `.env.production` automáticamente. Si preferís otro nombre, usá el que tengas y asegurate de cargarlo (ej. con `dotenv` o pasando variables al comando de PM2).

---

## 4. Instalar dependencias y compilar

En el VPS, dentro del proyecto:

```bash
cd /var/www/emprenor
npm ci
# o si no tenés package-lock: npm install
npm run build
```

Si el build termina sin errores, seguí al paso 5.

---

## 5. Ejecutar la app con PM2

Por defecto Next escucha en el puerto **3000**. Podés fijarlo con la variable `PORT`:

```bash
cd /var/www/emprenor
PORT=3000 pm2 start npm --name "emprenor" -- start
```

Para que PM2 arranque la app al reiniciar el servidor:

```bash
pm2 save
pm2 startup
# Ejecutá el comando que te muestre (sudo env PATH=...)
```

Comandos útiles:

```bash
pm2 status          # ver estado
pm2 logs emprenor   # ver logs
pm2 restart emprenor
pm2 stop emprenor
```

Comprobá que responda en el servidor:

```bash
curl -I http://127.0.0.1:3000
```

Deberías ver `HTTP/1.1 200` o `304`.

---

## 6. Nginx como proxy (para dominio y HTTPS)

Así la app se sirve por el puerto 80/443 y podés usar **emprenor.com.ar**.

Creá el sitio de Nginx:

```bash
sudo nano /etc/nginx/sites-available/emprenor
```

Contenido (reemplazá `emprenor.com.ar` si usás otro dominio):

```nginx
server {
    listen 80;
    server_name emprenor.com.ar www.emprenor.com.ar;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Activá el sitio y recargá Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/emprenor /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

Apuntá el dominio al VPS: en el DNS de **emprenor.com.ar** poné un registro **A** con valor **66.97.38.130**. Para **www**, un **CNAME** a **emprenor.com.ar** o también un A a la misma IP.

Cuando el DNS esté bien, podés agregar HTTPS con **Certbot** (Let's Encrypt):

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d emprenor.com.ar -d www.emprenor.com.ar
```

Certbot modifica la config de Nginx y renueva el certificado solo.

---

## 7. Sin Nginx (solo IP o host del VPS)

Si por ahora solo querés probar por IP o por **vps-5753489-x.dattaweb.com**:

1. Dejá la app corriendo con PM2 (puerto 3000).
2. Abrí en el firewall del VPS el puerto **3000** (y opcionalmente 80 si no usás Nginx).
3. En el panel de Dattaweb (o con `ufw`/`iptables`) permití TCP 3000.

Acceso: `http://66.97.38.130:3000` o `http://vps-5753489-x.dattaweb.com:3000`.

Para producción es mejor usar Nginx en 80/443 y no exponer el 3000.

---

## 8. Crear el primer administrador

Cuando la app esté arriba (por IP:3000 o por emprenor.com.ar):

1. Abrí en el navegador: **http://66.97.38.130:3000/login/setup** (o **https://emprenor.com.ar/login/setup** si ya configuraste dominio y HTTPS).
2. Completá nombre, email y contraseña.
3. Crear administrador.
4. Iniciá sesión en **/login** y entrá al panel en **/dashboard/admin**.

---

## 9. Actualizar la app después de cambios

Si subís cambios (por Git o por SCP):

```bash
cd /var/www/emprenor
git pull
# o volvé a subir los archivos por SCP
npm ci
npm run build
pm2 restart emprenor
```

---

## Resumen de tu servidor

| Dato        | Valor                        |
|------------|------------------------------|
| IP         | 66.97.38.130                 |
| Host       | vps-5753489-x.dattaweb.com   |
| Nodo       | Yoga                         |
| App (PM2)  | puerto 3000                  |
| Dominio    | emprenor.com.ar (DNS A → IP) |

Base de datos: seguí usando **Neon** (PostgreSQL) como en la guía principal; no hace falta instalar PostgreSQL en el VPS si ya tenés Neon configurado.
