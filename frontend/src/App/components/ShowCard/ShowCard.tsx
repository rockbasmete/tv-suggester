import { Star } from 'lucide-react';
import { usePresenter } from './logic/usePresenter';
import styles from './ShowCard.module.scss';

type ShowCardProps = Parameters<typeof usePresenter>[0];

export const ShowCard = (props: ShowCardProps) => {
  const {
    title, imageUrl, rating, summary, url, meta, hasImage, onImageError,
    isFavorite, isPending, favoriteLabel, starFill, onToggle, onTitleClick, cardVariant,
  } = usePresenter(props);

  return (
    <article
      className={cardVariant === 'spotlight' ? `${styles.card} ${styles.spotlight}` : styles.card}
      data-variant={cardVariant}
    >
      {hasImage ? (
        <img
          className={styles.poster}
          src={imageUrl ?? ''}
          alt={title}
          loading="lazy"
          onError={onImageError}
        />
      ) : (
        <div className={styles.noPoster}>Нет постера</div>
      )}
      <div className={styles.body}>
        <div className={styles.head}>
          <h3 className={styles.title}>
            {url ? (
              <a href={url} target="_blank" rel="noreferrer" onClick={onTitleClick}>{title}</a>
            ) : title}
          </h3>
          <div className={styles.actions}>
            <span className={styles.rating}><Star size={14} fill="currentColor" /> {rating}</span>
            <button
              type="button"
              className={isFavorite ? `${styles.favorite} ${styles.active}` : styles.favorite}
              aria-label={favoriteLabel}
              aria-pressed={isFavorite}
              title={favoriteLabel}
              disabled={isPending}
              onClick={onToggle}
            >
              <Star size={22} fill={starFill} />
            </button>
          </div>
        </div>
        <p className={styles.meta}>{meta}</p>
        {summary && <p className={styles.summary}>{summary}</p>}
      </div>
    </article>
  );
};
