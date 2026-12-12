import cors from 'cors';
import express from 'express';
import { showsRouter } from './showsRouter.js';
import { authRouter } from './authRouter.js';
import { favoritesRouter } from './favoritesRouter.js';
import { errorHandler, notFoundHandler } from './errorHandler.js';

export const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (request, response) => {
  response.json({ status: 'ok' });
});

app.use('/api/shows', showsRouter);
app.use('/api/auth', authRouter);
app.use('/api/favorites', favoritesRouter);
app.use(notFoundHandler);
app.use(errorHandler);
