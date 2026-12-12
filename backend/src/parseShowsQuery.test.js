import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parseShowsQuery } from './parseShowsQuery.js';

describe('parseShowsQuery', () => {
  it('применяет значения по умолчанию', () => {
    const result = parseShowsQuery({ q: '  show  ' });

    assert.deepEqual(result.value, {
      query: 'show',
      genre: null,
      page: 1,
      pageSize: 3,
    });
  });

  it('принимает жанр и параметры страницы', () => {
    const result = parseShowsQuery({ q: 'show', genre: 'Drama', page: '2', limit: '5' });

    assert.deepEqual(result.value, {
      query: 'show',
      genre: 'Drama',
      page: 2,
      pageSize: 5,
    });
  });

  it('отклоняет пустой поисковый запрос', () => {
    assert.match(parseShowsQuery({ q: ' ' }).error, /поисковый запрос/i);
  });

  it('отклоняет некорректную страницу', () => {
    assert.match(parseShowsQuery({ q: 'show', page: '0' }).error, /page/);
    assert.match(parseShowsQuery({ q: 'show', page: '1.5' }).error, /page/);
  });

  it('ограничивает размер страницы', () => {
    assert.match(parseShowsQuery({ q: 'show', limit: '100' }).error, /limit/);
  });
});
