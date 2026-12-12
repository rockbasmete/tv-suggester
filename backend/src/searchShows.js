import { fetchTvmazeShows } from './tvmazeApi.js';

const getGenres = (shows) => {
  const genres = new Set(shows.flatMap((show) => show.genres));
  return [...genres].sort((a, b) => a.localeCompare(b));
};

const getPagination = (page, pageSize, totalItems) => {
  const totalPages = Math.ceil(totalItems / pageSize);

  return {
    page,
    pageSize,
    totalItems,
    totalPages,
    hasPreviousPage: page > 1 && totalItems > 0,
    hasNextPage: page < totalPages,
  };
};

// Единый сценарий поиска: TVmaze → жанр → страница.
export const searchShows = async (
  { query, genre = null, page, pageSize },
  fetchImpl = fetch,
) => {
  const allShows = await fetchTvmazeShows(query, fetchImpl);
  const filteredShows = genre
    ? allShows.filter((show) => show.genres.includes(genre))
    : allShows;
  const start = (page - 1) * pageSize;

  return {
    shows: filteredShows.slice(start, start + pageSize),
    genres: getGenres(allShows),
    pagination: getPagination(page, pageSize, filteredShows.length),
  };
};
