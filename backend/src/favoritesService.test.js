import { beforeEach, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { clearFavorites } from './favoritesStore.js';
import { getFavorites, toggleFavorite } from './favoritesService.js';

const firstShow = { id: 1, name: 'Alpha', genres: ['Drama'] };
const secondShow = { id: 2, name: 'Beta', genres: ['Comedy'] };
const firstEmail = 'first@example.com';
const secondEmail = 'second@example.com';

describe('favoritesService', () => {
  beforeEach(clearFavorites);

  it('добавляет шоу и возвращает актуальный список пользователя', () => {
    const result = toggleFavorite(firstEmail, firstShow);

    assert.equal(result.isFavorite, true);
    assert.equal(result.count, 1);
    assert.deepEqual(result.shows, [firstShow]);
    assert.deepEqual(getFavorites(firstEmail), { shows: [firstShow], count: 1 });
  });

  it('повторное переключение удаляет шоу', () => {
    toggleFavorite(firstEmail, firstShow);
    const result = toggleFavorite(firstEmail, firstShow);

    assert.equal(result.isFavorite, false);
    assert.equal(result.count, 0);
    assert.deepEqual(result.shows, []);
  });

  it('хранит разные шоу независимо друг от друга', () => {
    toggleFavorite(firstEmail, firstShow);
    toggleFavorite(firstEmail, secondShow);
    toggleFavorite(firstEmail, firstShow);

    assert.deepEqual(getFavorites(firstEmail), { shows: [secondShow], count: 1 });
  });

  it('изолирует списки разных пользователей', () => {
    toggleFavorite(firstEmail, firstShow);
    toggleFavorite(secondEmail, secondShow);

    assert.deepEqual(getFavorites(firstEmail), { shows: [firstShow], count: 1 });
    assert.deepEqual(getFavorites(secondEmail), { shows: [secondShow], count: 1 });
  });
});
