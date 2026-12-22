import type { AnalyticsPeriod } from '../types/analytics';

export const buildAnalyticsPeriodQuery = (period: AnalyticsPeriod) => {
  const params = new URLSearchParams();
  if (period.from) params.set('from', period.from);
  if (period.to) params.set('to', period.to);
  const query = params.toString();
  return query ? `?${query}` : '';
};
