import { Router } from 'express';
import { requireCurrentUser } from './authService.js';
import { getSessionToken } from './sessionCookie.js';
import { getFavorites, toggleFavorite } from './favoritesService.js';
import { normalizeFavoriteShow } from './normalizeFavoriteShow.js';

export const favoritesRouter = Router();

favoritesRouter.get('/', (request, response, next) => {
  try {
    const user = requireCurrentUser(getSessionToken(request));
    response.json(getFavorites(user.email));
  } catch (error) {
    next(error);
  }
});

favoritesRouter.post('/toggle', (request, response, next) => {
  try {
    const user = requireCurrentUser(getSessionToken(request));
    const show = normalizeFavoriteShow(request.body?.show);

    if (!show) {
      response.status(400).json({
        error: { message: 'Передайте корректный объект show.' },
      });
      return;
    }

    response.json(toggleFavorite(user.email, show));
  } catch (error) {
    next(error);
  }
});
