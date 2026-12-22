import { Activity, History } from 'lucide-react';
import { usePresenter } from './logic/usePresenter';
import { AnalyticsUserChart } from './AnalyticsUserChart/AnalyticsUserChart';
import styles from './AnalyticsHistory.module.scss';

type AnalyticsHistoryProps = Parameters<typeof usePresenter>[0];

export const AnalyticsHistory = (props: AnalyticsHistoryProps) => {
  const {
    hasUser, title, eventCount, events, summary, error, isLoading, isEmpty, onRetry,
  } = usePresenter(props);

  if (!hasUser) {
    return (
      <section className={styles.empty}>
        <History size={32} />
        <h3>Выберите пользователя</h3>
        <p>Здесь появятся график и история его действий на сайте.</p>
      </section>
    );
  }

  return (
    <section className={styles.root} aria-labelledby="history-title">
      <header className={styles.header}>
        <div>
          <h3 id="history-title">{title}</h3>
          <p>{eventCount} событий · от ранних к поздним</p>
        </div>
        <Activity size={22} />
      </header>
      {isLoading && <p className={styles.status}>Загрузка истории…</p>}
      {error && (
        <div className={styles.error} role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry}>Повторить</button>
        </div>
      )}
      {!isLoading && !error && isEmpty && (
        <p className={styles.status}>За выбранный период событий нет.</p>
      )}
      {!isLoading && !error && !isEmpty && (
        <>
          <AnalyticsUserChart items={summary} />
          <h4 className={styles.timelineTitle}>Хронология</h4>
          <ol className={styles.timeline}>
            {events.map((event) => (
              <li className={styles.event} key={event.id}>
                <time className={styles.date} dateTime={event.occurredAt}>{event.dateLabel}</time>
                <div className={styles.eventBody}>
                  <h4>{event.title}</h4>
                  {event.detail && <p>{event.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
};
