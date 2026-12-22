import { useMemo, useState } from 'react';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import { buildAnalyticsPeriod } from './utils/buildAnalyticsPeriod';

export const useAnalyticsPeriod = () => {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const period = useMemo(() => buildAnalyticsPeriod(fromDate, toDate), [fromDate, toDate]);

  const trackPeriod = (from: string, to: string) => {
    void trackEvent('analytics_period_changed', { from: from || null, to: to || null });
  };

  const onFromChange = (value: string) => {
    const nextTo = toDate && value > toDate ? value : toDate;
    setFromDate(value);
    setToDate(nextTo);
    trackPeriod(value, nextTo);
  };

  const onToChange = (value: string) => {
    const nextFrom = fromDate && value && value < fromDate ? value : fromDate;
    setFromDate(nextFrom);
    setToDate(value);
    trackPeriod(nextFrom, value);
  };

  const onReset = () => {
    setFromDate('');
    setToDate('');
    trackPeriod('', '');
  };

  return {
    fromDate, toDate, period, isFiltered: Boolean(fromDate || toDate),
    onFromChange, onToChange, onReset,
  };
};
