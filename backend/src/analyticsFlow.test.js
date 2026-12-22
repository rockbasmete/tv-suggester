import { after, before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { app } from './app.js';
import { clearAnalytics } from './analyticsStore.js';
import { clearSessions } from './sessionsStore.js';
import { clearUsers } from './usersStore.js';

let server;
let baseUrl;

const request = (path, { cookie, ...options } = {}) => fetch(`${baseUrl}${path}`, {
  ...options,
  headers: {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(cookie ? { Cookie: cookie } : {}),
  },
});

const track = (type, cookie, properties = {}) => request('/api/analytics/events', {
  method: 'POST', cookie, body: JSON.stringify({ type, properties }),
});

const cookieOf = (response) => response.headers.get('set-cookie')?.split(';')[0];

const login = async (email) => {
  const response = await request('/api/auth/login', {
    method: 'POST', body: JSON.stringify({ email }),
  });
  return cookieOf(response);
};

describe('аналитика', () => {
  before(async () => {
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => new Promise((resolve) => server.close(resolve)));

  beforeEach(() => {
    clearAnalytics();
    clearSessions();
    clearUsers();
  });

  it('собирает анонимные события в отдельную группу', async () => {
    const first = await track('app_opened', null);
    assert.equal(first.status, 201);
    assert.match(first.headers.get('set-cookie'), /tv_suggester_anonymous/);
    const firstCookie = cookieOf(first);

    await track('page_viewed', firstCookie, { view: 'search' });
    await track('app_opened', null);
    const response = await request('/api/analytics/users');
    const { users } = await response.json();

    assert.equal(users.length, 1);
    assert.equal(users[0].id, 'anonymous');
    assert.equal(users[0].isAnonymous, true);
    assert.equal(users[0].eventCount, 3);

    const history = await request('/api/analytics/users/anonymous/events');
    assert.deepEqual((await history.json()).events.map((event) => event.type), [
      'app_opened', 'page_viewed', 'app_opened',
    ]);
  });

  it('разделяет историю авторизованных пользователей', async () => {
    const firstCookie = await login('first@example.com');
    const secondCookie = await login('second@example.com');
    await track('login_succeeded', firstCookie);
    await track('search_completed', firstCookie, { query: 'murder', totalCount: 4 });
    await track('login_succeeded', secondCookie);

    const { users } = await (await request('/api/analytics/users')).json();
    assert.deepEqual(users.map((user) => user.id).sort(), [
      'first@example.com', 'second@example.com',
    ]);

    const response = await request('/api/analytics/users/first%40example.com/events');
    const history = await response.json();
    assert.equal(history.user.email, 'first@example.com');
    assert.equal(history.events.length, 2);
    assert.equal(history.events[1].properties.query, 'murder');
  });

  it('валидирует событие и сообщает об отсутствующей истории', async () => {
    const invalid = await track('Bad type!', null);
    assert.equal(invalid.status, 400);
    const missing = await request('/api/analytics/users/nobody/events');
    assert.equal(missing.status, 404);
    const invalidPeriod = await request('/api/analytics/summary?from=not-a-date');
    assert.equal(invalidPeriod.status, 400);
    const reversed = await request(
      '/api/analytics/users/anonymous/events?from=2026-12-21&to=2026-12-20',
    );
    assert.equal(reversed.status, 400);
  });
});
