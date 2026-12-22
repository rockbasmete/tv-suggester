import { useState } from 'react';
import type { AnalyticsComparisonItem, AnalyticsPeriod } from '../../../types/analytics';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import { useAnalyticsUsers } from './useAnalyticsUsers';
import { useAnalyticsComparison } from './useAnalyticsComparison';
import { useAnalyticsPeriod } from './useAnalyticsPeriod';
import { toAnalyticsUserItem } from './utils/toAnalyticsUserItem';
import type { AnalyticsUserItem } from './utils/toAnalyticsUserItem';

export interface AnalyticsPagePresenterResult {
  anonymousUsers: AnalyticsUserItem[];
  registeredUsers: AnalyticsUserItem[];
  selectedUser: AnalyticsUserItem | null;
  comparison: AnalyticsComparisonItem[];
  isComparisonLoading: boolean;
  comparisonError: string | null;
  isLoading: boolean;
  error: string | null;
  refreshKey: number;
  period: AnalyticsPeriod;
  fromDate: string;
  toDate: string;
  isFiltered: boolean;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onPeriodReset: () => void;
  onRefresh: () => void;
  onUserSelect: (userId: string) => void;
}

export const usePresenter = (): AnalyticsPagePresenterResult => {
  const { users, error, isLoading, refreshKey, onRefresh } = useAnalyticsUsers();
  const periodState = useAnalyticsPeriod();
  const comparisonState = useAnalyticsComparison(refreshKey, periodState.period);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const items = users.map(toAnalyticsUserItem);
  const selectedUser = items.find((user) => user.id === selectedId) ?? null;

  const onUserSelect = (userId: string) => {
    setSelectedId(userId);
    void trackEvent('analytics_user_selected', { userId });
  };

  return {
    anonymousUsers: items.filter((user) => user.isAnonymous),
    registeredUsers: items.filter((user) => !user.isAnonymous),
    selectedUser,
    comparison: comparisonState.items,
    isComparisonLoading: comparisonState.isLoading,
    comparisonError: comparisonState.error,
    isLoading,
    error,
    refreshKey,
    period: periodState.period,
    fromDate: periodState.fromDate,
    toDate: periodState.toDate,
    isFiltered: periodState.isFiltered,
    onFromChange: periodState.onFromChange,
    onToChange: periodState.onToChange,
    onPeriodReset: periodState.onReset,
    onRefresh,
    onUserSelect,
  };
};
