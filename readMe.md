# Entrega Final — Backend II Coderhouse

## Descripción general

Servidor REST para un ecommerce desarrollado con **Node.js + Express 5**, **MongoDB/Mongoose**, **Passport.js** y **JWT**. La entrega final refactorizó completamente la arquitectura para aplicar patrones de diseño profesionales y extender la lógica de negocio.

---

## Arquitectura en capas

El servidor sigue el patrón **Router → Controller → Service → Repository → DAO → Model**, con responsabilidades claramente separadas en cada nivel:

```
src/
├── dao/              ← acceso directo a Mongoose
├── repositories/     ← interfaz entre servicio y DAO
├── services/         ← lógica de negocio
├── dtos/             ← transformación de datos salientes
├── controllers/      ← coordinación request/response
├── middlewares/      ← autenticación y autorización
└── routers/          ← definición de endpoints
```

**DAO (Data Access Object):** Es la única capa que conoce a Mongoose. Encapsula todas las queries. Si en el futuro se cambia MongoDB por otra base de datos, solo se modifican los DAOs sin tocar ninguna otra capa. Se implementaron `UserDAO`, `ProductDAO`, `CartDAO` y `TicketDAO`.

**Repository:** Envuelve al DAO y expone la interfaz que consume el Service. Es el punto de extensión natural para agregar caché, validaciones de entrada o múltiples fuentes de datos sin afectar la lógica de negocio.

**Service:** Contiene toda la lógica de negocio. Los controllers no toman decisiones, solo coordinan la request y delegan al service correspondiente.

**DTO (Data Transfer Object):** `UserDTO` define exactamente qué campos expone la API hacia el cliente. `password`, `__v`, `resetToken` y `resetTokenExpires` nunca salen en ninguna respuesta.

---

## Funcionalidades implementadas

### 1. Ruta `/current` con DTO
`GET /api/sessions/current` retorna exclusivamente los datos no sensibles del usuario autenticado mediante `UserDTO`: `id`, `name`, `email`, `role` y `cart`. La contraseña y los campos internos de Mongoose quedan completamente ocultos.

### 2. Middleware de autorización por rol
El middleware `authorization(...roles)` acepta uno o múltiples roles y rechaza con `403 Forbidden` a quien no pertenezca a ninguno:

- **Solo admin** puede crear, actualizar y eliminar productos (`POST/PUT/DELETE /api/products`).
- **Solo user** puede agregar productos al carrito, quitarlos y realizar compras (`POST/DELETE /api/carts/:cid/product/:pid`, `POST /api/carts/:cid/purchase`).

Esto refleja la separación de roles de un ecommerce real: el administrador gestiona el catálogo pero no compra.

### 3. Modelo Ticket y lógica de compra
El endpoint `POST /api/carts/:cid/purchase` implementa la lógica de compra completa:

1. Obtiene el carrito populado con los datos de cada producto.
2. Por cada ítem verifica si hay stock suficiente.
3. Si hay stock: descuenta la cantidad del producto y acumula al total.
4. Si no hay stock: el producto va a la lista de fallidos.
5. Si al menos un producto fue comprado, crea un **Ticket** con `code` único, `purchaseDatetime`, `amount` y `purchaser` (email del comprador).
6. Actualiza el carrito dejando únicamente los productos que no pudieron procesarse.

La respuesta incluye el ticket generado y el listado de productos fallidos, permitiendo al frontend informar al usuario exactamente qué pudo comprarse y qué no.

### 4. Sistema de recuperación de contraseña
Flujo completo en tres pasos:

- `POST /api/sessions/forgot-password`: Genera un token criptográfico con `crypto.randomBytes` (64 caracteres hex), lo persiste en el usuario junto a su fecha de expiración (1 hora desde la solicitud), y envía un email con el link de reset mediante **Nodemailer + Gmail**. El endpoint responde siempre `200` independientemente de si el email existe, para no revelar qué cuentas están registradas.

- `GET /reset-password?token=...`: Renderiza el formulario de nueva contraseña con el token embebido.

- `POST /api/sessions/reset-password`: Busca al usuario por token verificando simultáneamente que no haya expirado (`$gt: Date.now()` en la query de MongoDB). Valida que la nueva contraseña sea distinta a la anterior con `bcrypt.compareSync`. Al resetear exitosamente, anula el token en la DB (`null`) para que no pueda reutilizarse.

---

## Autenticación

Passport.js con cinco estrategias:
- **Local register/login** con bcrypt
- **JWT** extraído de cookie `httpOnly`
- **Google OAuth 2.0**
- **GitHub OAuth**

---

## Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/sessions/register` | — | Registro de usuario |
| POST | `/api/sessions/login` | — | Login, devuelve cookie JWT |
| GET | `/api/sessions/logout` | — | Cierra sesión |
| GET | `/api/sessions/current` | JWT | Datos del usuario (DTO) |
| GET | `/api/sessions/google` | — | Login con Google |
| GET | `/api/sessions/github` | — | Login con GitHub |
| POST | `/api/sessions/forgot-password` | — | Solicitar reset de contraseña |
| POST | `/api/sessions/reset-password` | — | Restablecer contraseña con token |
| GET | `/api/products` | — | Listar productos (paginado) |
| GET | `/api/products/:pid` | — | Obtener producto por ID |
| POST | `/api/products` | JWT + admin | Crear producto |
| PUT | `/api/products/:pid` | JWT + admin | Actualizar producto |
| DELETE | `/api/products/:pid` | JWT + admin | Eliminar producto |
| GET | `/api/carts/:cid` | — | Ver carrito |
| POST | `/api/carts/:cid/product/:pid` | JWT + user | Agregar producto al carrito |
| DELETE | `/api/carts/:cid/product/:pid` | JWT + user | Quitar producto del carrito |
| POST | `/api/carts/:cid/purchase` | JWT + user | Finalizar compra y generar ticket |

---

## Variables de entorno (`.env`)

```
PORT=3000
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRATION=1h
GMAIL_USER=
GMAIL_PASS=
BASE_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=http://localhost:3000/api/sessions/google/callback
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GITHUB_CALLBACK_URL=http://localhost:3000/api/sessions/github/callback
```

> `GMAIL_PASS` debe ser una **App Password** de Google, no la contraseña real de la cuenta. Se genera en: Google Account → Seguridad → Verificación en 2 pasos → Contraseñas de aplicaciones.

---

## Instalación y uso

```bash
npm install
npm run dev
```

Para poblar la base de datos con productos de prueba:

```bash
node src/seed.js
```

---

## Stack tecnológico

`Express 5` · `MongoDB` · `Mongoose` · `Passport.js` · `JSON Web Token` · `bcrypt` · `Nodemailer` · `Handlebars` · `dotenv` · `cookie-parser`
