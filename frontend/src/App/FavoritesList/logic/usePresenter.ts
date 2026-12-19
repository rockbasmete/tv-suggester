import type { Show } from '../../../types/show';
import { useShowCardVariant } from '../../logic/useShowCardVariant';

interface FavoritesListProps {
  shows: Show[];
  pendingFavoriteIds: number[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  onFavoriteToggle: (show: Show) => void;
}

export const usePresenter = (props: FavoritesListProps) => ({
  ...props,
  cardVariant: useShowCardVariant(),
  cards: props.shows.map((show) => ({
    show,
    isFavorite: true,
    isPending: props.pendingFavoriteIds.includes(show.id),
  })),
  hasResults: props.shows.length > 0,
});
