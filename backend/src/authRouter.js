import { Router } from 'express';
import { getCurrentUser, login, logout } from './authService.js';
import {
  clearSessionCookie,
  getSessionToken,
  setSessionCookie,
} from './sessionCookie.js';

export const authRouter = Router();

authRouter.post('/login', (request, response, next) => {
  try {
    const { user, sessionToken } = login(request.body?.email);
    setSessionCookie(response, sessionToken);
    response.json({ user });
  } catch (error) {
    next(error);
  }
});

authRouter.post('/logout', (request, response) => {
  logout(getSessionToken(request));
  clearSessionCookie(response);
  response.json({ user: null });
});

authRouter.get('/me', (request, response) => {
  const user = getCurrentUser(getSessionToken(request));
  response.json({ user });
});
