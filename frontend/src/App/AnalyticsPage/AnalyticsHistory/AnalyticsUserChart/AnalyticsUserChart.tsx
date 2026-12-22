import {
  Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from 'recharts';
import { usePresenter } from './logic/usePresenter';
import styles from './AnalyticsUserChart.module.scss';

type AnalyticsUserChartProps = Parameters<typeof usePresenter>[0];

export const AnalyticsUserChart = (props: AnalyticsUserChartProps) => {
  const { items, hasData, chartWidth } = usePresenter(props);

  if (!hasData) return null;

  return (
    <section className={styles.root} aria-labelledby="user-chart-title">
      <h4 id="user-chart-title">Количество событий</h4>
      <p>Высота столбца соответствует числу действий каждого типа.</p>
      <div className={styles.chartScroll}>
        <div
          className={styles.chart}
          style={{ width: chartWidth }}
          role="img"
          aria-label="Столбчатая диаграмма количества событий пользователя"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={items} margin={{ top: 24, right: 16, left: 0, bottom: 8 }}>
              <CartesianGrid stroke="#2c3649" vertical={false} />
              <XAxis
                dataKey="label"
                interval={0}
                angle={-35}
                textAnchor="end"
                height={104}
                tick={{ fill: '#c3c9d7', fontSize: 11 }}
              />
              <YAxis
                allowDecimals={false}
                width={32}
                tick={{ fill: '#a6aec0', fontSize: 11 }}
              />
              <Tooltip
                cursor={{ fill: '#1a2332' }}
                contentStyle={{ background: '#161c29', border: '1px solid #3a465c', borderRadius: 8 }}
                labelStyle={{ color: '#e8ecf4' }}
              />
              <Bar dataKey="count" name="Событий" fill="#9bb7ff" maxBarSize={44}>
                <LabelList dataKey="count" position="top" fill="#e8ecf4" fontSize={12} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};
