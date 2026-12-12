import { httpClient } from './httpClient';
import type { AuthResult, CurrentUserResult } from '../types/auth';

const AUTH_URL = '/api/auth';

export const authApi = {
  me: (signal?: AbortSignal) =>
    httpClient.get<CurrentUserResult>(`${AUTH_URL}/me`, signal),
  login: (email: string) =>
    httpClient.post<AuthResult>(`${AUTH_URL}/login`, { email }),
  logout: () =>
    httpClient.post<CurrentUserResult>(`${AUTH_URL}/logout`),
};
