# 🚀 GUÍA COMPLETA: Deploy Rocket Launch Manager

Este documento contiene todos los pasos para desplegar tu aplicación.

---

## PARTE 1: CONFIGURAR SSH EN MAC Y GITHUB

### Paso 1.1: Generar clave SSH
Abre una terminal y ejecuta:

```bash
ssh-keygen -t ed25519 -C "tu_email@ejemplo.com"
```

**IMPORTANTE:** Reemplaza `tu_email@ejemplo.com` con el email de tu cuenta GitHub.

Cuando te pida "Enter file in which to save the key", presiona **Enter** (acepta la ubicación por defecto).

Cuando te pida passphrase, puedes poner una contraseña o dejarla vacía (presiona Enter dos veces).

### Paso 1.2: Agregar clave al ssh-agent
Ejecuta:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

### Paso 1.3: Añadir clave SSH a GitHub
1. Copia tu clave pública:
```bash
cat ~/.ssh/id_ed25519.pub
```

2. Ve a: https://github.com/settings/keys

3. Click en **"New SSH key"**

4. En "Title" pon: "MacBook Pro" (o el nombre de tu computadora)

5. En "Key" pega todo el contenido que copiaste (comienza con `ssh-ed25519`)

6. Click en **"Add SSH key"**

### Paso 1.4: Configurar Git global
Ejecuta (reemplaza con tus datos):

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu_email@ejemplo.com"
```

---

## PARTE 2: CREAR REPOSITORIO EN GITHUB Y SUBIR PROYECTO

### Paso 2.1: Crear repositorio en GitHub
1. Ve a: https://github.com/new
2. En "Repository name" escribe: `rocket-launch-manager`
3. Deja el resto por defecto
4. Click en **"Create repository"**
5. **NO** marques ninguna opción de las que muestran después
6. Copia la URL que aparece (será algo como: `git@github.com:tuusuario/rocket-launch-manager.git`)

### Paso 2.2: Configurar remote y hacer primer commit
En tu terminal, ejecuta estos comandos dentro de la carpeta del proyecto:

```bash
cd rocket-launch-manager

# Agregar remote (REEMPLAZA con tu URL de GitHub)
git remote add origin git@github.com:TU_USUARIO/rocket-launch-manager.git

# Ignorar archivos del sistema Mac
echo ".DS_Store" >> .gitignore
echo "node_modules/" >> .gitignore

# Agregar todos los archivos
git add .

# Hacer commit
git commit -m "Initial commit: Rocket Launch Manager"

# Renombrar rama a main
git branch -M main

# Subir a GitHub
git push -u origin main
```

**⚠️ IMPORTANTE:** En el paso de `git remote add origin`, debes reemplazar `TU_USUARIO` con tu nombre de usuario de GitHub.

---

## PARTE 3: CONFIGURAR EL DROPLET DE DIGITALOCEAN

### Paso 3.1: Conectar al droplet
En tu terminal ejecuta:

```bash
ssh root@TU_IP_DROPLET
```

**⚠️ IMPORTANTE:** Reemplaza `TU_IP_DROPLET` con la IP de tu droplet (ej: `192.168.1.1`)

Te pedirá la contraseña que configuraste en DigitalOcean.

### Paso 3.2: Actualizar sistema e instalar Node.js
Una vez conectado al droplet, ejecuta:

```bash
apt update && apt upgrade -y
```

Después:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
```

Verifica la instalación:
```bash
node --version
npm --version
```

### Paso 3.3: Instalar Nginx (servidor web)
```bash
apt install -y nginx
```

### Paso 3.4: Configurar firewall
```bash
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw enable
```

---

## PARTE 4: DESPLEGAR LA APLICACIÓN

### Paso 4.1: Clonar el repositorio en el droplet
Desde tu terminal (conectado al droplet):

```bash
cd /var/www
git clone git@github.com:TU_USUARIO/rocket-launch-manager.git
cd rocket-launch-manager
```

### Paso 4.2: Instalar dependencias
```bash
npm install
```

### Paso 4.3: Build del proyecto
```bash
npm run build
```

### Paso 4.4: Configurar Nginx
```bash
# Crear configuración
nano /etc/nginx/sites-available/rocket-launch-manager
```

Copia y pega esta configuración:

```nginx
server {
    listen 80;
    server_name TU_IP_DROPLET;

    root /var/www/rocket-launch-manager/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**⚠️ IMPORTANTE:** Reemplaza `TU_IP_DROPLET` con la IP de tu droplet.

Guarda y sale (Ctrl+O, Enter, Ctrl+X).

### Paso 4.5: Habilitar sitio
```bash
ln -s /etc/nginx/sites-available/rocket-launch-manager /etc/nginx/sites-enabled/
rm /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

### Paso 4.6: ¡Listo! 🚀
Abre tu navegador y visita:
```
http://TU_IP_DROPLET
```

---

## NOTAS ADICIONALES

### Si quieres usar un dominio personalizado:
1. Crea un registro A en tu proveedor de dominio apuntando a tu IP
2. Actualiza el archivo de Nginx con tu dominio

### Para actualizar la aplicación en el futuro:
```bash
cd /var/www/rocket-launch-manager
git pull origin main
npm run build
```

### Seguridad adicional (opcional):
- Instalar Fail2Ban: `apt install -y fail2ban`
- Configurar SSL con Let's Encrypt: `apt install -y certbot python3-certbot-nginx`
