import { useCallback, useState } from 'react';
import type { Show } from '../../types/show';
import { trackEvent } from '../../logic/tasks/trackEvent';
import { useAuth } from './useAuth';
import { useFavorites } from './useFavorites';
import { useShowsSearch } from './useShowsSearch';
import { useToast } from './useToast';
import { useAppAnalytics } from './useAppAnalytics';
import type { AppView } from './types';

type AuthResult = ReturnType<typeof useAuth>;
type SearchResult = ReturnType<typeof useShowsSearch>;
type FavoritesResult = Omit<ReturnType<typeof useFavorites>, 'onFavoriteToggle'>;
type ToastResult = ReturnType<typeof useToast>;

export interface AppPresenterResult extends AuthResult, SearchResult, FavoritesResult {
  query: string;
  hasQuery: boolean;
  selectedGenre: string | null;
  isLoginView: boolean;
  isFavoritesView: boolean;
  isAnalyticsView: boolean;
  analyticsLabel: string;
  toast: ToastResult['toast'];
  onQueryChange: (value: string) => void;
  onGenreSelect: (genre: string | null) => void;
  onPageChange: (page: number) => void;
  onFavoritesClick: () => void;
  onAnalyticsClick: () => void;
  onLoginClick: () => void;
  onLoginSuccess: () => void;
  onLoginCancel: () => void;
  onFavoriteToggle: (show: Show) => void;
  onToastClose: () => void;
}

export const usePresenter = (): AppPresenterResult => {
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<AppView>('search');
  const { toast, notify, closeToast } = useToast();
  const auth = useAuth();
  const search = useShowsSearch({ query, genre: selectedGenre, page });
  const favorites = useFavorites(auth.currentUser, notify);
  const { onLogoutClick: logout } = auth;
  const { onFavoriteToggle: toggleFavorite } = favorites;
  useAppAnalytics(view);

  const onQueryChange = useCallback((value: string) => {
    setQuery(value);
    setSelectedGenre(null);
    setPage(1);
  }, []);

  const onGenreSelect = useCallback((genre: string | null) => {
    setSelectedGenre(genre);
    setPage(1);
    void trackEvent('genre_selected', { genre });
  }, []);

  const onPageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
    void trackEvent('pagination_changed', { page: nextPage });
  }, []);

  const onFavoritesClick = useCallback(() => {
    setView(view === 'favorites' ? 'search' : 'favorites');
  }, [view]);

  const onAnalyticsClick = useCallback(() => {
    setView(view === 'analytics' ? 'search' : 'analytics');
  }, [view]);

  const onLogoutClick = useCallback(async () => {
    await logout();
    setView('search');
  }, [logout]);

  const onFavoriteToggle = useCallback((show: Show) => {
    if (!auth.currentUser) {
      void trackEvent('favorite_auth_required', { showId: show.id, showName: show.name });
      setView('login');
      return;
    }
    void toggleFavorite(show);
  }, [auth.currentUser, toggleFavorite]);

  return {
    query, hasQuery: query.trim().length > 0, selectedGenre,
    isLoginView: view === 'login',
    isFavoritesView: view === 'favorites' && Boolean(auth.currentUser),
    isAnalyticsView: view === 'analytics',
    analyticsLabel: view === 'analytics' ? 'К поиску' : 'Аналитика',
    toast, ...auth, ...search, ...favorites,
    onQueryChange, onGenreSelect, onPageChange, onFavoritesClick, onAnalyticsClick,
    onLoginClick: () => setView('login'),
    onLoginSuccess: () => setView('search'),
    onLoginCancel: () => setView('search'),
    onLogoutClick, onFavoriteToggle, onToastClose: closeToast,
  };
};
