import express from 'express'
import cors from 'cors'
import { jogadorRoutes } from './routes/jogador.routes.js';
import { authRoutes } from './routes/auth.routes.js';
import { chessComRoutes } from './routes/chesscom.routes.js';
import { authMiddleware } from './middlewares/auth.middleware.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());
app.use(cors());

// Rotas públicas
app.use('/auth', authRoutes);

// Rotas privadas: só passam com token JWT válido
app.use('/jogadores', authMiddleware, jogadorRoutes);
app.use('/chesscom', authMiddleware, chessComRoutes);

// Sempre por último
app.use(errorMiddleware);

export { app };
