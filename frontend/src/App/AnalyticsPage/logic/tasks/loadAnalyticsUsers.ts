import { analyticsApi } from '../../../../api/analyticsApi';

export const loadAnalyticsUsers = (signal?: AbortSignal) =>
  analyticsApi.getUsers(signal);
