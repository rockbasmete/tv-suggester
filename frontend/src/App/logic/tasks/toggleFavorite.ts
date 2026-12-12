import { favoritesApi } from '../../../api/favoritesApi';
import type { Show } from '../../../types/show';

export const toggleFavorite = (show: Show) => favoritesApi.toggle(show);
