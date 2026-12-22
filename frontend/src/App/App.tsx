import { lazy, Suspense } from 'react';
import { BarChart3 } from 'lucide-react';
import { usePresenter } from './logic/usePresenter';
import styles from './App.module.scss';
import { SearchBar } from './SearchBar/SearchBar';
import { GenreChips } from './GenreChips/GenreChips';
import { ShowList } from './ShowList/ShowList';
import { FavoritesButton } from './FavoritesButton/FavoritesButton';
import { FavoritesList } from './FavoritesList/FavoritesList';
import { AuthControls } from './AuthControls/AuthControls';
import { LoginPage } from './LoginPage/LoginPage';
import { Toast } from './Toast/Toast';

const AnalyticsPage = lazy(() => import('./AnalyticsPage/AnalyticsPage')
  .then((module) => ({ default: module.AnalyticsPage })));

export const App = () => {
  const {
    query, hasQuery, selectedGenre, isLoginView, isFavoritesView, isAnalyticsView, toast,
    shows, totalCount, currentPage, pageCount, genres, analyticsLabel,
    isLoading, error, retry, currentUser, isAuthLoading, isLogoutLoading, authError,
    favoriteShows, favoriteIds, favoritesCount, pendingFavoriteIds,
    isFavoritesLoading, favoritesError,
    onQueryChange, onGenreSelect, onPageChange, onLoginClick, onLoginSuccess,
    onLoginCancel, onLogoutClick, onFavoritesClick, onFavoritesRetry, onAnalyticsClick,
    onFavoriteToggle, onToastClose,
  } = usePresenter();

  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>TV Suggester</h1>
          <p className={styles.subtitle}>Найди свой следующий сериал</p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className={isAnalyticsView ? `${styles.analyticsButton} ${styles.active}` : styles.analyticsButton}
            onClick={onAnalyticsClick}
          >
            <BarChart3 size={18} />
            <span>{analyticsLabel}</span>
          </button>
          {currentUser && (
            <FavoritesButton
              count={favoritesCount}
              isActive={isFavoritesView}
              onClick={onFavoritesClick}
            />
          )}
          <AuthControls
            email={currentUser?.email ?? null}
            isLoading={isAuthLoading}
            isLogoutLoading={isLogoutLoading}
            onLoginClick={onLoginClick}
            onLogoutClick={onLogoutClick}
          />
        </div>
      </header>

      {authError && <p className={styles.authError} role="alert">{authError}</p>}

      {isAnalyticsView ? (
        <Suspense fallback={<p className={styles.status}>Загрузка аналитики…</p>}>
          <AnalyticsPage />
        </Suspense>
      ) : isLoginView ? (
        <LoginPage onSuccess={onLoginSuccess} onCancel={onLoginCancel} />
      ) : isFavoritesView ? (
        <FavoritesList
          shows={favoriteShows}
          pendingFavoriteIds={pendingFavoriteIds}
          isLoading={isFavoritesLoading}
          error={favoritesError}
          onRetry={onFavoritesRetry}
          onFavoriteToggle={onFavoriteToggle}
        />
      ) : (
        <>
          <SearchBar value={query} onChange={onQueryChange} />
          {error ? (
            <div className={styles.error} role="alert">
              <p>{error}</p>
              <button className={styles.retryButton} onClick={retry}>Повторить</button>
            </div>
          ) : (
            <>
              <GenreChips genres={genres} selected={selectedGenre} onSelect={onGenreSelect} />
              {isLoading ? <p className={styles.status}>Загрузка…</p> : (
                <ShowList
                  shows={shows}
                  totalCount={totalCount}
                  currentPage={currentPage}
                  pageCount={pageCount}
                  hasQuery={hasQuery}
                  favoriteIds={favoriteIds}
                  pendingFavoriteIds={pendingFavoriteIds}
                  onPageChange={onPageChange}
                  onFavoriteToggle={onFavoriteToggle}
                />
              )}
            </>
          )}
        </>
      )}
      <Toast toast={toast} onClose={onToastClose} />
    </main>
  );
};
