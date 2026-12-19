import type { Show } from '../../../types/show';
import { useShowCardVariant } from '../../logic/useShowCardVariant';

interface ShowListProps {
  shows: Show[];
  totalCount: number;
  currentPage: number;
  pageCount: number;
  hasQuery: boolean;
  favoriteIds: number[];
  pendingFavoriteIds: number[];
  onPageChange: (page: number) => void;
  onFavoriteToggle: (show: Show) => void;
}

export const usePresenter = (props: ShowListProps) => {
  const { shows, favoriteIds, pendingFavoriteIds } = props;
  const cards = shows.map((show) => ({
    show,
    isFavorite: favoriteIds.includes(show.id),
    isPending: pendingFavoriteIds.includes(show.id),
  }));

  return {
    ...props,
    cards,
    cardVariant: useShowCardVariant(),
    hasResults: shows.length > 0,
    emptyMessage: props.hasQuery
      ? 'Ничего не найдено. Попробуйте изменить запрос или сбросить фильтр жанра.'
      : 'Введите название сериала, чтобы начать поиск.',
  };
};
