import { vi } from 'vitest';
import { clearCurrentUser } from '../store/currentUser';
import type { Show, ShowsSearchResult } from '../types/show';

export const makeShow = (id: number, name: string, genres: string[]): Show => ({
  id,
  name,
  genres,
  imageUrl: null,
  rating: 7.5,
  summary: `<p>${name} description</p>`,
  premiered: '2020-01-01',
  language: 'English',
  url: '',
});

export const mockShows: Show[] = [
  makeShow(1, 'Alpha Show', ['Drama', 'Comedy']),
  makeShow(2, 'Beta Show', ['Comedy']),
  makeShow(3, 'Gamma Show', ['Crime']),
  makeShow(4, 'Delta Show', ['Drama']),
  makeShow(5, 'Epsilon Show', ['Comedy', 'Crime']),
];

export const fetchMock = vi.fn();
let currentEmail: string | null = null;
let favoritesByEmail: Record<string, Show[]> = {};

const createSearchResponse = (url: string): ShowsSearchResult => {
  const params = new URL(url, 'http://localhost').searchParams;
  const genre = params.get('genre');
  const page = Number(params.get('page') ?? 1);
  const filtered = genre ? mockShows.filter((show) => show.genres.includes(genre)) : mockShows;
  const start = (page - 1) * 3;

  return {
    shows: filtered.slice(start, start + 3),
    genres: ['Comedy', 'Crime', 'Drama'],
    pagination: {
      page,
      pageSize: 3,
      totalItems: filtered.length,
      totalPages: Math.ceil(filtered.length / 3),
      hasPreviousPage: page > 1,
      hasNextPage: page < Math.ceil(filtered.length / 3),
    },
  };
};

const toggleFavorite = (email: string, show: Show) => {
  const favoriteShows = favoritesByEmail[email] ?? [];
  const isFavorite = favoriteShows.some((item) => item.id === show.id);
  favoritesByEmail[email] = isFavorite
    ? favoriteShows.filter((item) => item.id !== show.id)
    : [...favoriteShows, show];
  const shows = favoritesByEmail[email];

  return { shows, count: shows.length, isFavorite: !isFavorite, show };
};

const unauthorized = () => ({
  ok: false,
  status: 401,
  json: async () => ({ error: { message: 'Войдите, чтобы работать с избранным.' } }),
});

export const mockFetchSuccess = ({ authenticated = true } = {}) => {
  currentEmail = authenticated ? 'test@example.com' : null;
  favoritesByEmail = {};
  clearCurrentUser();

  fetchMock.mockImplementation(async (url: string, init?: RequestInit) => {
    if (url === '/api/auth/me') {
      return { ok: true, json: async () => ({ user: currentEmail ? { email: currentEmail } : null }) };
    }

    if (url === '/api/auth/login') {
      const { email } = JSON.parse(String(init?.body)) as { email: string };
      if (!email.includes('@')) {
        return {
          ok: false,
          status: 400,
          json: async () => ({ error: { message: 'Введите корректный email.' } }),
        };
      }
      currentEmail = email.trim().toLowerCase();
      return { ok: true, json: async () => ({ user: { email: currentEmail } }) };
    }

    if (url === '/api/auth/logout') {
      currentEmail = null;
      return { ok: true, json: async () => ({ user: null }) };
    }

    if (url === '/api/favorites') {
      if (!currentEmail) return unauthorized();
      const shows = favoritesByEmail[currentEmail] ?? [];
      return { ok: true, json: async () => ({ shows, count: shows.length }) };
    }

    if (url === '/api/favorites/toggle') {
      if (!currentEmail) return unauthorized();
      const { show } = JSON.parse(String(init?.body)) as { show: Show };
      return { ok: true, json: async () => toggleFavorite(currentEmail!, show) };
    }

    return { ok: true, json: async () => createSearchResponse(url) };
  });
};
