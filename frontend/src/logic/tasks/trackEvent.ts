import { analyticsApi } from '../../api/analyticsApi';
import type { AnalyticsEventType, AnalyticsProperties } from '../../types/analytics';

export interface TrackEventResult {
  error: Error | null;
}

export const trackEvent = async (
  type: AnalyticsEventType,
  properties: AnalyticsProperties = {},
): Promise<TrackEventResult> => {
  try {
    await analyticsApi.track(type, properties);
    return { error: null };
  } catch (error) {
    return { error: error instanceof Error ? error : new Error('Analytics error') };
  }
};
