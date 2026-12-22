import { RefreshCw, Users } from 'lucide-react';
import { usePresenter } from './logic/usePresenter';
import styles from './AnalyticsUsers.module.scss';

type AnalyticsUsersProps = Parameters<typeof usePresenter>[0];

export const AnalyticsUsers = (props: AnalyticsUsersProps) => {
  const {
    sections, selectedUserId, isLoading, error, isEmpty, onRefresh, onUserSelect,
  } = usePresenter(props);

  return (
    <aside className={styles.root} aria-label="Пользователи аналитики">
      <div className={styles.heading}>
        <h3><Users size={18} /> Пользователи</h3>
        <button
          type="button"
          className={styles.refresh}
          aria-label="Обновить аналитику"
          title="Обновить аналитику"
          disabled={isLoading}
          onClick={onRefresh}
        >
          <RefreshCw size={17} />
        </button>
      </div>
      {isLoading && <p className={styles.status}>Загрузка пользователей…</p>}
      {error && <p className={styles.error} role="alert">{error}</p>}
      {!isLoading && !error && isEmpty && (
        <p className={styles.status}>Событий пока нет. Вернитесь к поиску и выполните действие.</p>
      )}
      {!error && sections.map((section) => (
        <section className={styles.group} key={section.id}>
          <h4 className={styles.groupTitle}>{section.title}</h4>
          <div className={styles.list}>
            {section.users.map((user) => (
              <button
                type="button"
                key={user.id}
                className={selectedUserId === user.id ? `${styles.user} ${styles.active}` : styles.user}
                aria-pressed={selectedUserId === user.id}
                onClick={() => onUserSelect(user.id)}
              >
                <span className={styles.userLabel}>{user.label}</span>
                <span className={styles.meta}>{user.eventCount} событий</span>
                <span className={styles.activity}>{user.activityLabel}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </aside>
  );
};
