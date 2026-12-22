import { analyticsApi } from '../../../../api/analyticsApi';
import type { AnalyticsPeriod } from '../../../../types/analytics';

export const loadAnalyticsHistory = (
  userId: string,
  period: AnalyticsPeriod,
  signal?: AbortSignal,
) => analyticsApi.getHistory(userId, period, signal);
