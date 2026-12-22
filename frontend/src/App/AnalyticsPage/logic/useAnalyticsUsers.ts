import { useCallback, useEffect, useState } from 'react';
import type { AnalyticsUser } from '../../../types/analytics';
import { isAbortError } from '../../../utils/isAbortError';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import { loadAnalyticsUsers } from './tasks/loadAnalyticsUsers';

const LOAD_ERROR = 'Не удалось загрузить список пользователей.';

export const useAnalyticsUsers = () => {
  const [users, setUsers] = useState<AnalyticsUser[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    loadAnalyticsUsers(controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setUsers(result.users);
      })
      .catch((loadError: unknown) => {
        if (!controller.signal.aborted && !isAbortError(loadError)) setError(LOAD_ERROR);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [refreshKey]);

  const onRefresh = useCallback(() => {
    setLoading(true);
    setError(null);
    setRefreshKey((value) => value + 1);
    void trackEvent('analytics_refreshed');
  }, []);

  return { users, error, isLoading, refreshKey, onRefresh };
};
