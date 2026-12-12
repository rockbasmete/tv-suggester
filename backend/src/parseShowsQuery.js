import {
  DEFAULT_PAGE_SIZE,
  MAX_PAGE_SIZE,
  MAX_QUERY_LENGTH,
} from './config.js';

const parseInteger = (value, fallback) => {
  if (value === undefined) return fallback;
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null;
  return Number(value);
};

export const parseShowsQuery = (query) => {
  const searchText = typeof query.q === 'string' ? query.q.trim() : '';
  const page = parseInteger(query.page, 1);
  const pageSize = parseInteger(query.limit, DEFAULT_PAGE_SIZE);
  const genre = typeof query.genre === 'string' && query.genre.trim()
    ? query.genre.trim()
    : null;

  if (!searchText || searchText.length > MAX_QUERY_LENGTH) {
    return { error: `Укажите поисковый запрос длиной от 1 до ${MAX_QUERY_LENGTH} символов.` };
  }

  if (!page || page < 1) {
    return { error: 'Параметр page должен быть положительным целым числом.' };
  }

  if (!pageSize || pageSize < 1 || pageSize > MAX_PAGE_SIZE) {
    return { error: `Параметр limit должен быть числом от 1 до ${MAX_PAGE_SIZE}.` };
  }

  return {
    value: { query: searchText, genre, page, pageSize },
  };
};
