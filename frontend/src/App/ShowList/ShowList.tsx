import { usePresenter } from './logic/usePresenter';
import styles from './ShowList.module.scss';
import { ShowCard } from '../components/ShowCard/ShowCard';
import { Pagination } from './Pagination/Pagination';

type ShowListProps = Parameters<typeof usePresenter>[0];

export const ShowList = (props: ShowListProps) => {
  const {
    cards, totalCount, currentPage, pageCount, hasResults, emptyMessage,
    onPageChange, onFavoriteToggle, cardVariant,
  } = usePresenter(props);

  if (!hasResults) return <p className={styles.empty}>{emptyMessage}</p>;

  return (
    <>
      <p className={styles.counter}>Найдено шоу: {totalCount}</p>
      <ul className={cardVariant === 'spotlight' ? `${styles.list} ${styles.spotlight}` : styles.list}>
        {cards.map((card) => (
          <li key={card.show.id}>
            <ShowCard {...card} cardVariant={cardVariant} onFavoriteToggle={onFavoriteToggle} />
          </li>
        ))}
      </ul>
      <Pagination currentPage={currentPage} pageCount={pageCount} onPageChange={onPageChange} />
    </>
  );
};
