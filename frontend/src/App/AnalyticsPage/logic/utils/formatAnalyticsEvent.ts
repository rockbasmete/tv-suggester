import type { AnalyticsEvent } from '../../../../types/analytics';
import { analyticsEventLabels } from './analyticsEventLabels';
import { getAnalyticsEventDetail } from './getAnalyticsEventDetail';

export const formatAnalyticsEvent = (event: AnalyticsEvent) => ({
  title: analyticsEventLabels[event.type] ?? event.type,
  detail: getAnalyticsEventDetail(event),
});
