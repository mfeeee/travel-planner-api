import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { healthRoutes } from './routes/health.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { tripRoutes } from './modules/trips/routes/trip.routes.js';
import { authRoutes } from './modules/users/routes/auth.routes.js';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));

app.use('/api/v1', healthRoutes);
app.use('/api/v1', tripRoutes);
app.use('/api/v1', authRoutes);

app.use((_req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found' });
});

app.use(errorHandler);

export { app };
