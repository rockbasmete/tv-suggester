import { useMemo, useState } from 'react';
import type { Show, ShowCardVariant } from '../../../../types/show';
import { trackEvent } from '../../../../logic/tasks/trackEvent';
import { formatRating, getYear, stripHtml } from './helpers';

interface ShowCardProps {
  show: Show;
  isFavorite: boolean;
  isPending: boolean;
  cardVariant: ShowCardVariant;
  onFavoriteToggle: (show: Show) => void;
}

export const usePresenter = ({
  show, isFavorite, isPending, cardVariant, onFavoriteToggle,
}: ShowCardProps) => {
  const [isImageFailed, setImageFailed] = useState(false);
  const formatted = useMemo(() => ({
    title: show.name,
    imageUrl: show.imageUrl,
    year: getYear(show.premiered),
    language: show.language ?? '',
    genres: show.genres.join(' · '),
    rating: formatRating(show.rating),
    summary: stripHtml(show.summary),
    url: show.url,
  }), [show]);

  const favoriteLabel = isFavorite
    ? `Удалить «${show.name}» из избранного`
    : `Добавить «${show.name}» в избранное`;

  return {
    ...formatted,
    hasImage: Boolean(formatted.imageUrl) && !isImageFailed,
    onImageError: () => setImageFailed(true),
    meta: [formatted.year, formatted.language, formatted.genres].filter(Boolean).join(' · '),
    isFavorite,
    isPending,
    cardVariant,
    favoriteLabel,
    starFill: isFavorite ? 'currentColor' : 'none',
    onToggle: () => onFavoriteToggle(show),
    onTitleClick: () => {
      void trackEvent('show_opened', { showId: show.id, showName: show.name });
    },
  };
};
