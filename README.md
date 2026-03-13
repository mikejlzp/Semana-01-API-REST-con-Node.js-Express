# API REST - Users Management

API RESTful construida con Node.js, Express y TypeScript para gestión de usuarios.

## Instalación

```bash
npm install
```

## Uso

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

## Endpoints

| Método | URL | Descripción | Body |
|--------|-----|-------------|------|
| GET | `/api/users` | Obtener todos los usuarios | - |
| GET | `/api/users/:id` | Obtener usuario por ID | - |
| POST | `/api/users` | Crear nuevo usuario | `{ name, email }` |
| PUT | `/api/users/:id` | Actualizar usuario | `{ name?, email? }` |
| DELETE | `/api/users/:id` | Eliminar usuario | - |

## Ejemplo

```bash
# Crear usuario
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}'

# Listar usuarios
curl http://localhost:3000/api/users
```

## Stack

- Node.js v22
- Express.js v4.18
- TypeScript v5.x

## Estructura

```
src/
├── routes/          # Definición de rutas
├── controllers/     # Lógica de negocio
├── middlewares/     # Middlewares personalizados
├── models/          # Modelos de datos
└── app.ts          # Configuración de Express
```
