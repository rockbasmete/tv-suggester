import { CalendarDays } from 'lucide-react';
import { usePresenter } from './logic/usePresenter';
import styles from './AnalyticsPeriodFilter.module.scss';

type AnalyticsPeriodFilterProps = Parameters<typeof usePresenter>[0];

export const AnalyticsPeriodFilter = (props: AnalyticsPeriodFilterProps) => {
  const {
    fromDate, toDate, isFiltered, onFromChange, onToChange, onReset,
  } = usePresenter(props);

  return (
    <section className={styles.root} aria-labelledby="period-title">
      <div className={styles.heading}>
        <CalendarDays size={20} />
        <div>
          <h3 id="period-title">Период</h3>
          <p>Даты применяются к обоим графикам и хронологии.</p>
        </div>
      </div>
      <div className={styles.controls}>
        <label className={styles.field}>
          <span>С</span>
          <input
            type="date"
            value={fromDate}
            max={toDate || undefined}
            onChange={(event) => onFromChange(event.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span>По</span>
          <input
            type="date"
            value={toDate}
            min={fromDate || undefined}
            onChange={(event) => onToChange(event.target.value)}
          />
        </label>
        <button type="button" onClick={onReset} disabled={!isFiltered}>
          Весь период
        </button>
      </div>
    </section>
  );
};
