import { authApi } from '../../../../api/authApi';
import { setCurrentUser } from '../../../../store/currentUser';
import type { AuthResult } from '../../../../types/auth';

export const login = async (email: string): Promise<AuthResult> => {
  const result = await authApi.login(email);
  setCurrentUser(result.user);
  return result;
};
