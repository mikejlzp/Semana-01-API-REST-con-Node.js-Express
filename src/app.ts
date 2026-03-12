import express, { Application } from 'express';
import { usersRouter } from './routes/users.routes';
import { loggerMiddleware } from './middlewares/logger.middleware';
import { errorMiddleware } from './middlewares/error.middleware';

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(express.json());
app.use(loggerMiddleware);

// Rutas
app.use('/api/users', usersRouter);

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API REST - Semana 01',
    endpoints: {
      users: '/api/users'
    }
  });
});

// Middleware de errores (debe ir al final)
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
