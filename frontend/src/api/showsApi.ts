import { httpClient } from './httpClient';
import type { SearchShowsParams, ShowsSearchResult } from '../types/show';

const SHOWS_URL = '/api/shows';

const buildUrl = ({ query, genre, page, pageSize = 3 }: SearchShowsParams): string => {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(pageSize),
  });

  if (genre) params.set('genre', genre);
  return `${SHOWS_URL}?${params.toString()}`;
};

export const showsApi = {
  search: (params: SearchShowsParams, signal?: AbortSignal) =>
    httpClient.get<ShowsSearchResult>(buildUrl(params), signal),
};
