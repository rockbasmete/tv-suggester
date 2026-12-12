import { authApi } from '../../../api/authApi';
import { clearCurrentUser } from '../../../store/currentUser';
import type { CurrentUserResult } from '../../../types/auth';

export const logout = async (): Promise<CurrentUserResult> => {
  const result = await authApi.logout();
  clearCurrentUser();
  return result;
};
