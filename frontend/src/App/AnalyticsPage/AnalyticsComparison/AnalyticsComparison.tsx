import {
  Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts';
import { usePresenter } from './logic/usePresenter';
import styles from './AnalyticsComparison.module.scss';

type AnalyticsComparisonProps = Parameters<typeof usePresenter>[0];

export const AnalyticsComparison = (props: AnalyticsComparisonProps) => {
  const {
    items, isLoading, error, hasData, chartHeight, onRetry,
  } = usePresenter(props);

  return (
    <section className={styles.root} aria-labelledby="comparison-title">
      <header className={styles.header}>
        <div>
          <h3 id="comparison-title">Сравнение активности</h3>
          <p>Одинаковые действия двух групп на одном графике.</p>
        </div>
        <div className={styles.legend} aria-label="Обозначения графика">
          <span className={styles.anonymous}>Анонимные</span>
          <span className={styles.authenticated}>Авторизованные</span>
        </div>
      </header>
      {isLoading && <p className={styles.status}>Загрузка сводки…</p>}
      {error && (
        <div className={styles.error} role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry}>Повторить</button>
        </div>
      )}
      {!isLoading && !error && !hasData && (
        <p className={styles.status}>В выбранном периоде пока нет событий.</p>
      )}
      {!isLoading && !error && hasData && (
        <div
          className={styles.chart}
          style={{ height: chartHeight }}
          role="img"
          aria-label="Сравнение числа событий анонимных и авторизованных пользователей"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={items} layout="vertical" margin={{ top: 8, right: 40, left: 8, bottom: 8 }}>
              <CartesianGrid stroke="#2c3649" horizontal={false} />
              <XAxis type="number" allowDecimals={false} tick={{ fill: '#a6aec0', fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="label"
                width={150}
                tick={{ fill: '#c3c9d7', fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: '#1a2332' }}
                contentStyle={{ background: '#161c29', border: '1px solid #3a465c', borderRadius: 8 }}
                labelStyle={{ color: '#e8ecf4' }}
              />
              <Bar dataKey="anonymousCount" name="Анонимные" fill="#9bb7ff" maxBarSize={14}>
                <LabelList dataKey="anonymousCount" position="right" fill="#c3c9d7" fontSize={11} />
              </Bar>
              <Bar dataKey="authenticatedCount" name="Авторизованные" fill="#f08a9d" maxBarSize={14}>
                <LabelList dataKey="authenticatedCount" position="right" fill="#c3c9d7" fontSize={11} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
};
