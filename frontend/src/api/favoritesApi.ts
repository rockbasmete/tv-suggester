import { httpClient } from './httpClient';
import type { FavoritesResult, ToggleFavoriteResult } from '../types/favorite';
import type { Show } from '../types/show';

const FAVORITES_URL = '/api/favorites';

export const favoritesApi = {
  getAll: (signal?: AbortSignal) =>
    httpClient.get<FavoritesResult>(FAVORITES_URL, signal),
  toggle: (show: Show) =>
    httpClient.post<ToggleFavoriteResult>(`${FAVORITES_URL}/toggle`, { show }),
};
