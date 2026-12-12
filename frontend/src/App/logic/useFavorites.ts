import { useCallback, useEffect, useState } from 'react';
import type { User } from '../../types/auth';
import type { Show } from '../../types/show';
import type { ToastType } from '../../types/toast';
import { isAbortError } from '../../utils/isAbortError';
import { loadFavorites } from './tasks/loadFavorites';
import { toggleFavorite } from './tasks/toggleFavorite';

const LOAD_ERROR = 'Не удалось загрузить избранное.';
const TOGGLE_ERROR = 'Не удалось изменить избранное. Попробуйте снова.';

type Notify = (text: string, type?: ToastType) => void;

interface FavoritesState {
  email: string | null;
  shows: Show[];
  pendingIds: number[];
  isLoading: boolean;
  error: string | null;
}

const initialState: FavoritesState = {
  email: null,
  shows: [],
  pendingIds: [],
  isLoading: false,
  error: null,
};

export const useFavorites = (currentUser: User | null, notify: Notify) => {
  const [state, setState] = useState<FavoritesState>(initialState);
  const [attempt, setAttempt] = useState(0);
  const email = currentUser?.email ?? null;
  const isCurrentUser = state.email === email;
  const shows = isCurrentUser ? state.shows : [];
  const pendingIds = isCurrentUser ? state.pendingIds : [];

  useEffect(() => {
    if (!email) return;
    const controller = new AbortController();

    loadFavorites(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setState({ email, shows: result.shows, pendingIds: [], isLoading: false, error: null });
        }
      })
      .catch((loadError: unknown) => {
        if (!controller.signal.aborted && !isAbortError(loadError)) {
          setState({ email, shows: [], pendingIds: [], isLoading: false, error: LOAD_ERROR });
        }
      });

    return () => controller.abort();
  }, [email, attempt]);

  const onFavoriteToggle = useCallback(async (show: Show) => {
    if (!email) {
      notify('Войдите, чтобы изменить избранное.', 'error');
      return;
    }

    setState((current) => ({
      ...current,
      email,
      pendingIds: [...(current.email === email ? current.pendingIds : []), show.id],
    }));

    try {
      const result = await toggleFavorite(show);
      setState((current) => ({ ...current, email, shows: result.shows }));
      notify(result.isFavorite
        ? `«${result.show.name}» добавлено в избранное`
        : `«${result.show.name}» удалено из избранного`);
    } catch {
      notify(TOGGLE_ERROR, 'error');
    } finally {
      setState((current) => current.email === email ? {
        ...current,
        pendingIds: current.pendingIds.filter((id) => id !== show.id),
      } : current);
    }
  }, [email, notify]);

  return {
    favoriteShows: shows,
    favoriteIds: shows.map((show) => show.id),
    favoritesCount: shows.length,
    pendingFavoriteIds: pendingIds,
    isFavoritesLoading: Boolean(email) && (!isCurrentUser || state.isLoading),
    favoritesError: isCurrentUser ? state.error : null,
    onFavoriteToggle,
    onFavoritesRetry: () => {
      setState((current) => ({ ...current, email, isLoading: true, error: null }));
      setAttempt((value) => value + 1);
    },
  };
};
