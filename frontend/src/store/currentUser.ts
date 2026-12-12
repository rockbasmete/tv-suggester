import type { User } from '../types/auth';

let currentUser: User | null = null;
const listeners = new Set<() => void>();

const notify = () => {
  listeners.forEach((listener) => listener());
};

export const getCurrentUser = (): User | null => currentUser;

export const setCurrentUser = (user: User) => {
  currentUser = user;
  notify();
};

export const clearCurrentUser = () => {
  currentUser = null;
  notify();
};

export const subscribeCurrentUser = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
