# HelpDesk Management

Sistema web de soporte técnico para registrar, asignar y dar seguimiento a tickets, con tres roles de usuario y diseño responsive.

![Dashboard del administrador](docs/screenshots/dashboard.png)

## Funcionalidades

| Rol | Puede |
|---|---|
| Administrador | Gestionar usuarios y categorías, ver todos los tickets, asignar técnicos, cambiar estados y ver estadísticas |
| Técnico | Ver sus tickets asignados, cambiar su estado y comentar |
| Cliente | Registrarse, crear tickets, ver los suyos y comentar |

- Autenticación con JWT y rutas protegidas según el rol.
- Flujo de estados: abierto, en progreso, resuelto y cerrado.
- Prioridades: baja, media, alta y crítica.
- Filtros, paginación e historial de cambios en cada ticket.

## Tecnologías

- **Frontend:** Angular 21 (standalone y signals) y Tailwind CSS 4.
- **Backend:** Node.js, Express 5, TypeScript y Zod.
- **Base de datos:** MySQL con Prisma 7.
- **Seguridad:** JWT, bcrypt, Helmet y CORS.

## Capturas

### Inicio de sesión
![Inicio de sesión](docs/screenshots/login.png)

### Listado de tickets
![Listado de tickets](docs/screenshots/tickets.png)

### Detalle de ticket
![Detalle de ticket](docs/screenshots/detalle.png)

### Administración de usuarios
![Administración de usuarios](docs/screenshots/usuarios.png)

### Versión móvil
<img src="docs/screenshots/movil.png" alt="Menú en móvil" width="320">

## Instalación

### Requisitos

- Node.js 20.19 o superior de la serie 20, 22.12 o superior de la serie 22, o 24
- npm
- MySQL

### 1. Backend

```bash
cd backend
npm install
```

Crea el archivo `backend/.env`:

```env
DATABASE_URL="mysql://USUARIO:CONTRASEÑA@localhost:3306/NOMBRE_BD"

DATABASE_HOST="localhost"
DATABASE_PORT=3306
DATABASE_USER="USUARIO"
DATABASE_PASSWORD="CONTRASEÑA"
DATABASE_NAME="NOMBRE_BD"

JWT_SECRET="una_clave_larga_y_aleatoria"
JWT_EXPIRES_IN="1d"
```

Prepara la base de datos en MySQL con las tablas y datos iniciales del proyecto (incluidos los roles). Luego genera el cliente de Prisma e inicia el servidor:

```bash
npx prisma generate
npm run dev
```

### 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
npm start
```

Abre `http://localhost:4200`. La dirección de la API se configura en `environment.apiUrl`.

## Mejoras futuras

- Guardar la sesión en cookies `HttpOnly` en lugar de `localStorage`.
- Desplegar la aplicación.