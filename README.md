# 🚀 Semana 01 - API REST con Node.js & Express

API RESTful completa construida con Node.js, Express y TypeScript para gestionar usuarios.

## 📋 Requisitos Previos

- Node.js 20+ LTS
- npm o yarn

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Modo desarrollo (con hot-reload)
npm run dev

# Compilar TypeScript
npm run build

# Ejecutar en producción
npm start
```

## 🔌 Endpoints

| Método | URL | Descripción | Body |
|--------|-----|-------------|------|
| GET | `/api/users` | Obtener todos los usuarios | - |
| GET | `/api/users/:id` | Obtener usuario por ID | - |
| POST | `/api/users` | Crear nuevo usuario | `{ name, email }` |
| PUT | `/api/users/:id` | Actualizar usuario | `{ name?, email? }` |
| DELETE | `/api/users/:id` | Eliminar usuario | - |

## 📝 Ejemplos de Uso

### Crear usuario
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Juan Pérez","email":"juan@example.com"}'
```

### Obtener todos los usuarios
```bash
curl http://localhost:3000/api/users
```

## 🏗️ Estructura del Proyecto

```
src/
├── routes/          # Definición de rutas
├── controllers/     # Lógica de negocio
├── middlewares/     # Middlewares personalizados
├── models/          # Modelos de datos
└── app.ts          # Configuración de Express
```

## 🧠 Conceptos Aprendidos

- Event Loop de Node.js
- Patrón de Middlewares en Express
- Arquitectura REST
- Tipado estático con TypeScript
- Manejo de errores centralizado

## 📚 Stack Tecnológico

- Node.js v20+
- Express.js v4.18
- TypeScript v5.x
- ts-node-dev (desarrollo)
