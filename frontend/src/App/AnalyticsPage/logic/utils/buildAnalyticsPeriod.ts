import type { AnalyticsPeriod } from '../../../../types/analytics';

export const buildAnalyticsPeriod = (fromDate: string, toDate: string): AnalyticsPeriod => {
  const period: AnalyticsPeriod = {};
  if (fromDate) period.from = new Date(`${fromDate}T00:00:00.000`).toISOString();
  if (toDate) period.to = new Date(`${toDate}T23:59:59.999`).toISOString();
  return period;
};
