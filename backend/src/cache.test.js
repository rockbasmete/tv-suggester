import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CACHE_TTL_MS } from './config.js';
import { clearCache, getCached, setCached } from './cache.js';

describe('cache', () => {
  beforeEach(clearCache);

  it('возвращает значение, пока не прошло пять минут', () => {
    const now = 1_000;
    setCached('request', ['show'], now);

    assert.deepEqual(getCached('request', now + CACHE_TTL_MS - 1), ['show']);
  });

  it('удаляет устаревшее значение', () => {
    const now = 1_000;
    setCached('request', ['old'], now);

    assert.equal(getCached('request', now + CACHE_TTL_MS), null);
    assert.equal(getCached('request', now), null);
  });

  it('различает разные запросы', () => {
    setCached('first', [1]);
    setCached('second', [2]);

    assert.deepEqual(getCached('first'), [1]);
    assert.deepEqual(getCached('second'), [2]);
  });
});
