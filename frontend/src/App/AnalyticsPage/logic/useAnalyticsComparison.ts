import { useEffect, useState } from 'react';
import type { AnalyticsComparisonItem, AnalyticsPeriod } from '../../../types/analytics';
import { isAbortError } from '../../../utils/isAbortError';
import { loadAnalyticsComparison } from './tasks/loadAnalyticsComparison';

const LOAD_ERROR = 'Не удалось загрузить сравнительную сводку.';

interface ComparisonState {
  key: string;
  items: AnalyticsComparisonItem[];
  error: string | null;
}

export const useAnalyticsComparison = (refreshKey: number, period: AnalyticsPeriod) => {
  const [state, setState] = useState<ComparisonState>({ key: '', items: [], error: null });
  const { from, to } = period;
  const requestKey = `${refreshKey}#${from ?? ''}#${to ?? ''}`;
  const isActual = state.key === requestKey;

  useEffect(() => {
    const controller = new AbortController();

    loadAnalyticsComparison({ from, to }, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setState({ key: requestKey, items: result.items, error: null });
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted && !isAbortError(error)) {
          setState({ key: requestKey, items: [], error: LOAD_ERROR });
        }
      });

    return () => controller.abort();
  }, [from, to, requestKey]);

  return {
    items: isActual ? state.items : [],
    error: isActual ? state.error : null,
    isLoading: !isActual,
  };
};
