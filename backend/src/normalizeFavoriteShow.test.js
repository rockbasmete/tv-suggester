import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeFavoriteShow } from './normalizeFavoriteShow.js';

describe('normalizeFavoriteShow', () => {
  it('сохраняет только известные поля шоу', () => {
    const result = normalizeFavoriteShow({
      id: 1,
      name: ' Alpha ',
      genres: ['Drama'],
      extra: 'не сохранять',
    });

    assert.deepEqual(result, {
      id: 1,
      name: 'Alpha',
      genres: ['Drama'],
      imageUrl: null,
      rating: null,
      summary: null,
      premiered: null,
      language: null,
      url: '',
    });
  });

  it('отклоняет некорректные данные', () => {
    assert.equal(normalizeFavoriteShow(null), null);
    assert.equal(normalizeFavoriteShow({ id: 0, name: 'Alpha', genres: [] }), null);
    assert.equal(normalizeFavoriteShow({ id: 1, name: '', genres: [] }), null);
    assert.equal(normalizeFavoriteShow({ id: 1, name: 'Alpha', genres: [1] }), null);
  });
});
