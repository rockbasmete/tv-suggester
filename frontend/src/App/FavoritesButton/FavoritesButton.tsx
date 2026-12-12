import { Star } from 'lucide-react';
import { usePresenter } from './logic/usePresenter';
import styles from './FavoritesButton.module.scss';

type FavoritesButtonProps = Parameters<typeof usePresenter>[0];

export const FavoritesButton = (props: FavoritesButtonProps) => {
  const { count, isActive, onClick, label, starFill } = usePresenter(props);

  return (
    <button
      type="button"
      className={isActive ? `${styles.button} ${styles.active}` : styles.button}
      onClick={onClick}
      aria-label={`${label}. Количество избранных: ${count}`}
      aria-pressed={isActive}
    >
      <Star size={19} fill={starFill} />
      <span>{label}</span>
      <span className={styles.count} aria-label={`Количество избранных: ${count}`}>{count}</span>
    </button>
  );
};
