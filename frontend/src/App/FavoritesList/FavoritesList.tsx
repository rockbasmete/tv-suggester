import { usePresenter } from './logic/usePresenter';
import { ShowCard } from '../components/ShowCard/ShowCard';
import styles from './FavoritesList.module.scss';

type FavoritesListProps = Parameters<typeof usePresenter>[0];

export const FavoritesList = (props: FavoritesListProps) => {
  const {
    cards, isLoading, error, hasResults, onRetry, onFavoriteToggle, cardVariant,
  } = usePresenter(props);

  if (isLoading) return <p className={styles.status}>Загрузка избранного…</p>;

  if (error) {
    return (
      <div className={styles.error} role="alert">
        <p>{error}</p>
        <button type="button" onClick={onRetry}>Повторить</button>
      </div>
    );
  }

  return (
    <section className={styles.root} aria-labelledby="favorites-title">
      <h2 id="favorites-title" className={styles.title}>Избранное</h2>
      {hasResults ? (
        <ul className={cardVariant === 'spotlight' ? `${styles.list} ${styles.spotlight}` : styles.list}>
          {cards.map((card) => (
            <li key={card.show.id}>
              <ShowCard {...card} cardVariant={cardVariant} onFavoriteToggle={onFavoriteToggle} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.status}>В избранном пока ничего нет. Добавьте шоу звёздочкой.</p>
      )}
    </section>
  );
};
