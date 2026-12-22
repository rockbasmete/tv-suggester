import { httpClient } from './httpClient';
import { buildAnalyticsPeriodQuery } from './buildAnalyticsPeriodQuery';
import type {
  AnalyticsComparisonResult,
  AnalyticsEventType,
  AnalyticsHistoryResult,
  AnalyticsPeriod,
  AnalyticsProperties,
  AnalyticsUsersResult,
} from '../types/analytics';

const ANALYTICS_URL = '/api/analytics';

export const analyticsApi = {
  track: (type: AnalyticsEventType, properties: AnalyticsProperties) =>
    httpClient.post(`${ANALYTICS_URL}/events`, { type, properties }),
  getUsers: (signal?: AbortSignal) =>
    httpClient.get<AnalyticsUsersResult>(`${ANALYTICS_URL}/users`, signal),
  getComparison: (period: AnalyticsPeriod, signal?: AbortSignal) =>
    httpClient.get<AnalyticsComparisonResult>(
      `${ANALYTICS_URL}/summary${buildAnalyticsPeriodQuery(period)}`, signal,
    ),
  getHistory: (userId: string, period: AnalyticsPeriod, signal?: AbortSignal) =>
    httpClient.get<AnalyticsHistoryResult>(
      `${ANALYTICS_URL}/users/${encodeURIComponent(userId)}/events${buildAnalyticsPeriodQuery(period)}`,
      signal,
    ),
};
