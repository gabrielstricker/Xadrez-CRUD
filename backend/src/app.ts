import express from 'express'
import cors from 'cors'
import { jogadorRoutes } from './routes/jogador.routes.js';
import { authRoutes } from './routes/auth.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());
app.use(cors());

// Rotas públicas
app.use('/auth', authRoutes);

app.use('/jogadores', jogadorRoutes);

// Sempre por último
app.use(errorMiddleware);

export { app };
