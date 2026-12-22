export type AnalyticsProperties = Record<string, string | number | boolean | null>;

export type AnalyticsEventType =
  | 'app_opened' | 'page_viewed' | 'search_input_changed'
  | 'search_submitted' | 'search_cleared' | 'search_completed' | 'search_failed'
  | 'genre_selected' | 'pagination_changed' | 'favorite_added' | 'favorite_removed'
  | 'favorite_auth_required' | 'show_opened' | 'login_succeeded' | 'login_failed'
  | 'logout_clicked' | 'analytics_user_selected' | 'analytics_refreshed'
  | 'analytics_period_changed';

export interface AnalyticsEvent {
  id: string;
  type: AnalyticsEventType;
  properties: AnalyticsProperties;
  occurredAt: string;
}

export interface AnalyticsUser {
  id: string;
  email: string | null;
  isAnonymous: boolean;
  eventCount: number;
  lastActivityAt: string;
}

export interface AnalyticsUsersResult {
  users: AnalyticsUser[];
}

export interface AnalyticsPeriod {
  from?: string;
  to?: string;
}

export interface AnalyticsSummaryItem {
  key: string;
  count: number;
}

export interface AnalyticsComparisonItem {
  key: string;
  anonymousCount: number;
  authenticatedCount: number;
}

export interface AnalyticsComparisonResult {
  items: AnalyticsComparisonItem[];
}

export interface AnalyticsHistoryResult {
  user: AnalyticsUser;
  events: AnalyticsEvent[];
  summary: AnalyticsSummaryItem[];
}
