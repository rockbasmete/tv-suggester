import { favoritesApi } from '../../../api/favoritesApi';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import type { Show } from '../../../types/show';

export const toggleFavorite = async (show: Show) => {
  const result = await favoritesApi.toggle(show);
  void trackEvent(result.isFavorite ? 'favorite_added' : 'favorite_removed', {
    showId: show.id,
    showName: show.name,
  });
  return result;
};
