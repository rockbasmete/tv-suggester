import { authApi } from '../../../api/authApi';
import { clearCurrentUser, setCurrentUser } from '../../../store/currentUser';
import type { CurrentUserResult } from '../../../types/auth';

export const loadCurrentUser = async (
  signal?: AbortSignal,
): Promise<CurrentUserResult> => {
  const result = await authApi.me(signal);

  if (result.user) {
    setCurrentUser(result.user);
  } else {
    clearCurrentUser();
  }

  return result;
};
