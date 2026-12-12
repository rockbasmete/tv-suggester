import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { clearCache } from './cache.js';
import { searchShows } from './searchShows.js';

const payload = [
  { id: 1, name: 'Alpha', genres: ['Drama', 'Comedy'] },
  { id: 2, name: 'Beta', genres: ['Comedy'] },
  { id: 3, name: 'Gamma', genres: ['Crime'] },
  { id: 4, name: 'Delta', genres: ['Drama'] },
  { id: 5, name: 'Epsilon', genres: ['Comedy', 'Crime'] },
].map((show) => ({ show }));

const createFetchMock = () => {
  let calls = 0;
  const fetchMock = async () => {
    calls += 1;
    return { ok: true, json: async () => payload };
  };
  return { fetchMock, getCalls: () => calls };
};

const params = { query: 'show', genre: null, page: 1, pageSize: 3 };

describe('searchShows', () => {
  beforeEach(clearCache);

  it('возвращает только запрошенную страницу и её метаданные', async () => {
    const { fetchMock } = createFetchMock();
    const result = await searchShows(params, fetchMock);

    assert.deepEqual(result.shows.map((show) => show.name), ['Alpha', 'Beta', 'Gamma']);
    assert.deepEqual(result.genres, ['Comedy', 'Crime', 'Drama']);
    assert.deepEqual(result.pagination, {
      page: 1,
      pageSize: 3,
      totalItems: 5,
      totalPages: 2,
      hasPreviousPage: false,
      hasNextPage: true,
    });
  });

  it('фильтрует по жанру до пагинации', async () => {
    const { fetchMock } = createFetchMock();
    const result = await searchShows({ ...params, genre: 'Drama' }, fetchMock);

    assert.deepEqual(result.shows.map((show) => show.name), ['Alpha', 'Delta']);
    assert.equal(result.pagination.totalItems, 2);
    assert.equal(result.pagination.totalPages, 1);
    assert.deepEqual(result.genres, ['Comedy', 'Crime', 'Drama']);
  });

  it('кеширует TVmaze-запрос между страницами и фильтрами', async () => {
    const { fetchMock, getCalls } = createFetchMock();

    await searchShows(params, fetchMock);
    await searchShows({ ...params, page: 2 }, fetchMock);
    await searchShows({ ...params, genre: 'Comedy' }, fetchMock);

    assert.equal(getCalls(), 1);
  });

  it('возвращает пустую страницу, если ничего не найдено', async () => {
    const { fetchMock } = createFetchMock();
    const result = await searchShows({ ...params, genre: 'Western' }, fetchMock);

    assert.deepEqual(result.shows, []);
    assert.equal(result.pagination.totalItems, 0);
    assert.equal(result.pagination.totalPages, 0);
    assert.equal(result.pagination.hasNextPage, false);
  });
});
