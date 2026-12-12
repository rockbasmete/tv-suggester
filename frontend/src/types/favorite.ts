import type { Show } from './show';

export interface FavoritesResult {
  shows: Show[];
  count: number;
}

export interface ToggleFavoriteResult extends FavoritesResult {
  isFavorite: boolean;
  show: Show;
}
