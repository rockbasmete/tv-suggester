import { useEffect, useState } from 'react';
import type {
  AnalyticsEvent, AnalyticsPeriod, AnalyticsSummaryItem,
} from '../../../../types/analytics';
import type { AnalyticsUserItem } from '../../logic/utils/toAnalyticsUserItem';
import { isAbortError } from '../../../../utils/isAbortError';
import { loadAnalyticsHistory } from '../../logic/tasks/loadAnalyticsHistory';
import { formatAnalyticsDate } from '../../logic/utils/formatAnalyticsDate';
import { formatAnalyticsEvent } from '../../logic/utils/formatAnalyticsEvent';

const LOAD_ERROR = 'Не удалось загрузить историю действий.';

interface AnalyticsHistoryProps {
  user: AnalyticsUserItem | null;
  refreshKey: number;
  period: AnalyticsPeriod;
}

interface HistoryState {
  key: string;
  events: AnalyticsEvent[];
  summary: AnalyticsSummaryItem[];
  error: string | null;
}

const initialState: HistoryState = { key: '', events: [], summary: [], error: null };

export const usePresenter = ({ user, refreshKey, period }: AnalyticsHistoryProps) => {
  const [state, setState] = useState(initialState);
  const [attempt, setAttempt] = useState(0);
  const userId = user?.id ?? null;
  const { from, to } = period;
  const requestKey = `${userId ?? ''}#${refreshKey}#${attempt}#${from ?? ''}#${to ?? ''}`;
  const isActual = Boolean(userId) && state.key === requestKey;

  useEffect(() => {
    if (!userId) return;
    const controller = new AbortController();

    loadAnalyticsHistory(userId, { from, to }, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setState({
            key: requestKey, events: result.events, summary: result.summary, error: null,
          });
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted && !isAbortError(error)) {
          setState({ key: requestKey, events: [], summary: [], error: LOAD_ERROR });
        }
      });

    return () => controller.abort();
  }, [userId, requestKey, from, to]);

  const events = isActual ? state.events.map((event) => ({
    id: event.id,
    occurredAt: event.occurredAt,
    dateLabel: formatAnalyticsDate(event.occurredAt),
    ...formatAnalyticsEvent(event),
  })) : [];

  return {
    hasUser: Boolean(user),
    title: user?.label ?? '',
    eventCount: isActual ? state.events.length : (user?.eventCount ?? 0),
    events,
    summary: isActual ? state.summary : [],
    error: isActual ? state.error : null,
    isLoading: Boolean(userId) && !isActual,
    isEmpty: isActual && state.events.length === 0,
    onRetry: () => setAttempt((value) => value + 1),
  };
};
