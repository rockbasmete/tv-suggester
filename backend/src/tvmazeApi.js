import { TVMAZE_SEARCH_URL } from './config.js';
import { getCached, setCached } from './cache.js';
import { mapShow } from './mapShow.js';

const createUpstreamError = (message) => {
  const error = new Error(message);
  error.status = 502;
  return error;
};

export const fetchTvmazeShows = async (query, fetchImpl = fetch) => {
  const url = `${TVMAZE_SEARCH_URL}?q=${encodeURIComponent(query)}`;
  const cachedShows = getCached(url);

  if (cachedShows) return cachedShows;

  let response;

  try {
    response = await fetchImpl(url);
  } catch {
    throw createUpstreamError('TVmaze недоступен. Попробуйте позже.');
  }

  if (!response.ok) {
    throw createUpstreamError(`TVmaze вернул статус ${response.status}.`);
  }

  const payload = await response.json();

  if (!Array.isArray(payload)) {
    throw createUpstreamError('TVmaze вернул неожиданный формат данных.');
  }

  const shows = payload.map(mapShow);
  setCached(url, shows);
  return shows;
};
