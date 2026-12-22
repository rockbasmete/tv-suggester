import { authApi } from '../../../api/authApi';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import { clearCurrentUser } from '../../../store/currentUser';
import type { CurrentUserResult } from '../../../types/auth';

export const logout = async (): Promise<CurrentUserResult> => {
  await trackEvent('logout_clicked');
  const result = await authApi.logout();
  clearCurrentUser();
  return result;
};
