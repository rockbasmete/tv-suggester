import { usePresenter } from './logic/usePresenter';
import { AnalyticsPeriodFilter } from './AnalyticsPeriodFilter/AnalyticsPeriodFilter';
import { AnalyticsComparison } from './AnalyticsComparison/AnalyticsComparison';
import { AnalyticsUsers } from './AnalyticsUsers/AnalyticsUsers';
import { AnalyticsHistory } from './AnalyticsHistory/AnalyticsHistory';
import styles from './AnalyticsPage.module.scss';

export const AnalyticsPage = () => {
  const {
    anonymousUsers, registeredUsers, selectedUser, isLoading, error, refreshKey,
    comparison, isComparisonLoading, comparisonError, onRefresh, onUserSelect,
    period, fromDate, toDate, isFiltered, onFromChange, onToChange, onPeriodReset,
  } = usePresenter();

  return (
    <section className={styles.root} aria-labelledby="analytics-title">
      <header className={styles.header}>
        <h2 id="analytics-title" className={styles.title}>Аналитика</h2>
        <p className={styles.subtitle}>
          Сравнивайте группы пользователей и изучайте действия каждого пользователя.
          Данные хранятся до перезапуска сервера.
        </p>
      </header>
      <AnalyticsPeriodFilter
        fromDate={fromDate}
        toDate={toDate}
        isFiltered={isFiltered}
        onFromChange={onFromChange}
        onToChange={onToChange}
        onReset={onPeriodReset}
      />
      <AnalyticsComparison
        items={comparison}
        isLoading={isComparisonLoading}
        error={comparisonError}
        onRetry={onRefresh}
      />
      <div className={styles.layout}>
        <AnalyticsUsers
          anonymousUsers={anonymousUsers}
          registeredUsers={registeredUsers}
          selectedUserId={selectedUser?.id ?? null}
          isLoading={isLoading}
          error={error}
          onRefresh={onRefresh}
          onUserSelect={onUserSelect}
        />
        <AnalyticsHistory user={selectedUser} refreshKey={refreshKey} period={period} />
      </div>
    </section>
  );
};
