import { randomUUID } from 'node:crypto';
import { findUser, saveUser } from './usersStore.js';
import { findSession, removeSession, saveSession } from './sessionsStore.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createError = (status, message) => Object.assign(new Error(message), { status });

const normalizeEmail = (value) => {
  if (typeof value !== 'string') return null;
  const email = value.trim().toLowerCase();
  return email.length <= 254 && EMAIL_PATTERN.test(email) ? email : null;
};

export const login = (value) => {
  const email = normalizeEmail(value);

  if (!email) {
    throw createError(400, 'Введите корректный email.');
  }

  const user = findUser(email) ?? saveUser(email);
  const sessionToken = randomUUID();
  saveSession(sessionToken, email);

  return { user, sessionToken };
};

export const getCurrentUser = (token) => {
  const session = token ? findSession(token) : null;
  return session ? findUser(session.email) : null;
};

export const requireCurrentUser = (token) => {
  const user = getCurrentUser(token);

  if (!user) {
    throw createError(401, 'Войдите, чтобы работать с избранным.');
  }

  return user;
};

export const logout = (token) => {
  if (token) removeSession(token);
};
