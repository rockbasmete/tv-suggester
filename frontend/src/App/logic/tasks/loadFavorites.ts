import { favoritesApi } from '../../../api/favoritesApi';

export const loadFavorites = (signal?: AbortSignal) => favoritesApi.getAll(signal);
