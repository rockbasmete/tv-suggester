import { after, before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { app } from './app.js';
import { clearFavorites } from './favoritesStore.js';
import { clearSessions } from './sessionsStore.js';
import { clearUsers } from './usersStore.js';

const show = { id: 1, name: 'Alpha', genres: ['Drama'] };
let server;
let baseUrl;

const request = (path, options = {}) => {
  const { cookie, ...init } = options;
  const headers = {
    ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    ...(cookie ? { Cookie: cookie } : {}),
  };
  return fetch(`${baseUrl}${path}`, { ...init, headers });
};

const login = (email) => request('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email }),
});

const sessionCookie = (response) => response.headers.get('set-cookie')?.split(';')[0];

describe('авторизация и персональное избранное', () => {
  before(async () => {
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  beforeEach(() => {
    clearFavorites();
    clearSessions();
    clearUsers();
  });

  it('отклоняет неверный email и запрос избранного без сессии', async () => {
    const invalidLogin = await login('not-an-email');
    assert.equal(invalidLogin.status, 400);

    const favorites = await request('/api/favorites');
    assert.equal(favorites.status, 401);
    assert.match((await favorites.json()).error.message, /Войдите/);

    const health = await request('/api/health');
    assert.equal(health.status, 200);
  });

  it('сохраняет список после повторного входа и изолирует пользователей', async () => {
    const firstLogin = await login(' First@Example.com ');
    assert.equal(firstLogin.status, 200);
    assert.match(firstLogin.headers.get('set-cookie'), /HttpOnly/);
    const firstCookie = sessionCookie(firstLogin);

    const toggle = await request('/api/favorites/toggle', {
      method: 'POST',
      cookie: firstCookie,
      body: JSON.stringify({ show }),
    });
    assert.equal(toggle.status, 200);
    assert.equal((await toggle.json()).count, 1);

    await request('/api/auth/logout', { method: 'POST', cookie: firstCookie });
    assert.equal((await request('/api/favorites', { cookie: firstCookie })).status, 401);

    const secondLogin = await login('first@example.com');
    const restored = await request('/api/favorites', {
      cookie: sessionCookie(secondLogin),
    });
    assert.deepEqual((await restored.json()).shows.map((item) => item.id), [1]);

    const otherLogin = await login('other@example.com');
    const otherFavorites = await request('/api/favorites', {
      cookie: sessionCookie(otherLogin),
    });
    assert.equal((await otherFavorites.json()).count, 0);
  });
});
