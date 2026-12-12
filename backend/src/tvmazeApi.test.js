import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CACHE_TTL_MS, TVMAZE_SEARCH_URL } from './config.js';
import { clearCache, setCached } from './cache.js';
import { fetchTvmazeShows } from './tvmazeApi.js';

const url = `${TVMAZE_SEARCH_URL}?q=show`;
const successResponse = {
  ok: true,
  json: async () => [{ show: { id: 1, name: 'Fresh', genres: [] } }],
};

describe('fetchTvmazeShows', () => {
  beforeEach(clearCache);

  it('не обращается к TVmaze повторно при актуальном кеше', async () => {
    let calls = 0;
    const fetchMock = async () => {
      calls += 1;
      return successResponse;
    };

    await fetchTvmazeShows('show', fetchMock);
    await fetchTvmazeShows('show', fetchMock);

    assert.equal(calls, 1);
  });

  it('обновляет устаревший кеш новым запросом', async () => {
    setCached(url, [{ id: 0, name: 'Old' }], Date.now() - CACHE_TTL_MS - 1);

    const result = await fetchTvmazeShows('show', async () => successResponse);

    assert.equal(result[0].name, 'Fresh');
  });

  it('возвращает понятную ошибку при сбое TVmaze', async () => {
    await assert.rejects(
      fetchTvmazeShows('show', async () => ({ ok: false, status: 503 })),
      (error) => error.status === 502 && /503/.test(error.message),
    );
  });
});
