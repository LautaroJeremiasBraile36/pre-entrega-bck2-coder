# Ecommerce Backend — Pre-entrega 1

Proyecto backend para la materia **Backend 2** de Coderhouse.

## Stack

- Node.js (ES Modules) + Express 5
- MongoDB + Mongoose
- Passport.js (Local, JWT, Google OAuth, GitHub OAuth)
- JWT en cookie httpOnly
- bcrypt para hash de contraseñas
- Handlebars para vistas

## Estructura

```
src/
├── app.js
├── utils.js
├── config/
│   ├── env.js              # Variables de entorno centralizadas
│   ├── db.js               # Conexión a MongoDB
│   └── passport.config.js  # Estrategias de Passport
├── models/
│   ├── user.model.js
│   ├── product.model.js
│   └── cart.model.js
├── controllers/
│   ├── sessions.controller.js
│   ├── products.controller.js
│   └── carts.controller.js
├── routers/
│   ├── sessions.router.js
│   ├── products.router.js
│   ├── carts.router.js
│   └── views.router.js
├── middlewares/
│   └── auth.middleware.js
└── views/
    ├── login.handlebars
    ├── register.handlebars
    └── products.handlebars
```

## Endpoints principales

| Método | Ruta | Acceso | Descripción |
|--------|------|--------|-------------|
| POST | `/api/sessions/register` | Público | Registro de usuario |
| POST | `/api/sessions/login` | Público | Login, devuelve cookie JWT |
| GET | `/api/sessions/current` | JWT válido | Datos del usuario logueado |
| GET | `/api/sessions/logout` | — | Cierra sesión |
| GET | `/api/sessions/google` | — | Login con Google |
| GET | `/api/sessions/github` | — | Login con GitHub |
| GET | `/api/products` | Público | Lista productos (paginada) |
| POST | `/api/products` | Admin | Crear producto |
| GET | `/api/carts/:cid` | — | Ver carrito |
| POST | `/api/carts/:cid/product/:pid` | JWT válido | Agregar producto al carrito |

## Configuración

Crear un archivo `.env` en la raíz con:

```
PORT=3000
MONGODB_URI=<tu_string_de_conexion>
JWT_SECRET=<clave_secreta>
JWT_EXPIRATION=1h
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=http://localhost:3000/api/sessions/google/callback
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GITHUB_CALLBACK_URL=http://localhost:3000/api/sessions/github/callback
```

## Scripts

```bash
npm install       # instalar dependencias
npm run dev       # desarrollo (node --watch)
npm start         # producción
```
