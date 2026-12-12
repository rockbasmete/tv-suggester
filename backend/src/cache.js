import { CACHE_TTL_MS } from './config.js';

// Обычный объект: ключ — URL запроса к TVmaze, значение — данные и срок жизни.
const cache = {};

export const getCached = (key, now = Date.now()) => {
  const entry = cache[key];

  if (!entry) return null;

  if (entry.expiresAt <= now) {
    delete cache[key];
    return null;
  }

  return entry.value;
};

export const setCached = (key, value, now = Date.now()) => {
  cache[key] = {
    value,
    expiresAt: now + CACHE_TTL_MS,
  };
};

// Используется в тестах, чтобы один тест не влиял на другой.
export const clearCache = () => {
  Object.keys(cache).forEach((key) => delete cache[key]);
};
