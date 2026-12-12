export interface User {
  email: string;
}

export interface AuthResult {
  user: User;
}

export interface CurrentUserResult {
  user: User | null;
}
