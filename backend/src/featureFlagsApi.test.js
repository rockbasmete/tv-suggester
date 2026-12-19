import { after, before, beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { app } from './app.js';
import { resetFeatureFlags } from './featureFlagsStore.js';

let server;
let baseUrl;

const readEvent = async (reader) => {
  const decoder = new TextDecoder();
  let buffer = '';

  while (!buffer.includes('\n\n')) {
    const { value, done } = await reader.read();
    assert.equal(done, false);
    buffer += decoder.decode(value, { stream: true });
  }

  const [event] = buffer.split('\n\n');
  return JSON.parse(event.split('\n').find((line) => line.startsWith('data:')).slice(5));
};

describe('Feature Flags API', () => {
  before(async () => {
    server = app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  });

  beforeEach(() => resetFeatureFlags());

  it('меняет произвольный флаг через GET и валидирует параметры', async () => {
    const response = await fetch(`${baseUrl}/api/feature-flags/set?name=compact-menu&enabled=true`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).flags['compact-menu'], true);

    const list = await fetch(`${baseUrl}/api/feature-flags`);
    assert.deepEqual((await list.json()).flags, {
      'show-card-v2': false,
      'compact-menu': true,
    });

    const invalid = await fetch(`${baseUrl}/api/feature-flags/set?name=flag&enabled=yes`);
    assert.equal(invalid.status, 400);
  });

  it('рассылает изменение через SSE', async () => {
    const controller = new AbortController();
    const events = await fetch(`${baseUrl}/api/feature-flags/events`, {
      signal: controller.signal,
    });
    assert.match(events.headers.get('content-type'), /text\/event-stream/);
    const reader = events.body.getReader();

    assert.deepEqual(await readEvent(reader), { flags: { 'show-card-v2': false } });
    await fetch(`${baseUrl}/api/feature-flags/set?name=show-card-v2&enabled=true`);
    assert.deepEqual(await readEvent(reader), { flags: { 'show-card-v2': true } });

    controller.abort();
    await reader.cancel().catch(() => {});
  });
});
