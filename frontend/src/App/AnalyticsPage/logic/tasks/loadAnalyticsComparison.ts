import { analyticsApi } from '../../../../api/analyticsApi';
import type { AnalyticsPeriod } from '../../../../types/analytics';

export const loadAnalyticsComparison = (period: AnalyticsPeriod, signal?: AbortSignal) =>
  analyticsApi.getComparison(period, signal);
