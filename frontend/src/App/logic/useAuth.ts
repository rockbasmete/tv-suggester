import { useCallback, useEffect, useState } from 'react';
import { useCurrentUser } from '../../store/useCurrentUser';
import { isAbortError } from '../../utils/isAbortError';
import { loadCurrentUser } from './tasks/loadCurrentUser';
import { logout } from './tasks/logout';

const LOAD_ERROR = 'Не удалось проверить авторизацию.';
const LOGOUT_ERROR = 'Не удалось выйти. Попробуйте снова.';

export const useAuth = () => {
  const currentUser = useCurrentUser();
  const [isLoading, setLoading] = useState(true);
  const [isLogoutLoading, setLogoutLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    loadCurrentUser(controller.signal)
      .catch((loadError: unknown) => {
        if (!isAbortError(loadError)) setError(LOAD_ERROR);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const onLogoutClick = useCallback(async () => {
    setLogoutLoading(true);
    setError(null);

    try {
      await logout();
    } catch {
      setError(LOGOUT_ERROR);
    } finally {
      setLogoutLoading(false);
    }
  }, []);

  return {
    currentUser,
    isAuthLoading: isLoading,
    isLogoutLoading,
    authError: error,
    onLogoutClick,
  };
};
